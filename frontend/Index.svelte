<script lang="ts">
  import { Block, UploadText } from "@gradio/atoms";
  import { Gradio } from "@gradio/utils";
  import Video from "./shared/InteractiveVideo.svelte";
  import { StatusTracker } from "@gradio/statustracker";
  import StaticVideo from "./shared/StaticVideo.svelte";
  import StaticAudio from "./shared/StaticAudio.svelte";
  import InteractiveAudio from "./shared/InteractiveAudio.svelte";
  import type { WebRTCValue } from "./shared/utils";

  interface WebRTCProps {
    value: WebRTCValue | string;
    button_labels: { start: string; stop: string; waiting: string };
    height: number | undefined;
    width: number | undefined;
    rtc_configuration: Object;
    time_limit: number | null;
    modality: "video" | "audio" | "audio-video";
    mode: "send-receive" | "receive" | "send";
    rtp_params: RTCRtpParameters;
    track_constraints: MediaTrackConstraints;
    icon: string | undefined;
    icon_button_color: string;
    pulse_color: string;
    icon_radius: number;
    variant: "textbox" | "wave";
    connection_state: "open" | "closed" | "unset";
    full_screen: boolean | null;
  }

  interface WebRTCEvents {
    tick: never;
    state_change: never;
    submit: any;
    error: string;
    warning: string;
    clear_status: any;
    clear: never;
    play: never;
    pause: never;
    upload: never;
    stop: never;
    end: never;
    start_recording: never;
    stop_recording: never;
  }

  let props = $props();
  const gradio = new Gradio<WebRTCEvents, WebRTCProps>(props, {
    modality: "video",
    mode: "send-receive",
    rtp_params: {} as RTCRtpParameters,
    track_constraints: {},
    icon_button_color: "var(--color-accent)",
    pulse_color: "var(--color-accent)",
    icon_radius: 50,
    variant: "wave",
    connection_state: "unset",
    full_screen: false,
    time_limit: null,
  });

  // The server sends no value until the stream starts, so start from the same
  // placeholder the component used before Gradio 6.
  if (gradio.props.value === null || gradio.props.value === undefined) {
    gradio.props.value =
      gradio.props.variant === "textbox" ||
      ((gradio.props.mode === "send-receive" || gradio.props.mode == "send") &&
        gradio.props.modality === "audio")
        ? { textbox: "", webrtc_id: "__webrtc_value__" }
        : "__webrtc_value__";
  }

  const server = $derived(gradio.shared.server as any);

  const on_change_cb = (msg: "change" | "tick" | any) => {
    if (
      msg?.type === "info" ||
      msg?.type === "warning" ||
      msg?.type === "error"
    ) {
      gradio.dispatch(
        msg?.type === "error" ? "error" : "warning",
        msg?.data || msg?.message,
      );
    } else if (msg?.type === "end_stream") {
      gradio.dispatch("warning", msg.data);
    } else if (msg?.type === "fetch_output") {
      gradio.dispatch("state_change");
    } else if (msg?.type === "send_input") {
      gradio.dispatch("tick");
    } else if (msg?.type === "submit") {
      gradio.dispatch("submit", msg.data);
    } else if (msg?.type === "connection_timeout") {
      gradio.dispatch(
        "warning",
        "Taking a while to connect. Are you on a VPN?",
      );
    } else if (msg?.type === "update_connection") {
      gradio.props.connection_state = msg.data;
    }
    if (msg.type === "state_change") {
      gradio.dispatch(msg === "change" ? "state_change" : "tick");
    }
  };

  const reject_cb = (msg: any) => {
    if (
      msg.status === "failed" &&
      msg.meta?.error === "concurrency_limit_reached"
    ) {
      gradio.dispatch(
        "error",
        `Too many concurrent connections. Please try again later!`,
      );
    } else if (
      msg.status === "failed" &&
      msg.meta?.error === "connection_already_exists"
    ) {
      gradio.dispatch("error", "Connection already exists");
    } else {
      gradio.dispatch("error", "Unexpected server error");
    }
  };
</script>

<Block
  visible={gradio.shared.visible}
  variant={"solid"}
  border_mode={"base"}
  padding={false}
  elem_id={gradio.shared.elem_id}
  elem_classes={gradio.shared.elem_classes}
  height={gradio.props.height}
  width={gradio.props.width}
  container={gradio.props.full_screen ? false : true}
  scale={gradio.shared.scale}
  min_width={gradio.shared.min_width}
  allow_overflow={false}
>
  <StatusTracker
    autoscroll={gradio.shared.autoscroll}
    i18n={gradio.i18n}
    {...gradio.shared.loading_status}
    on_clear_status={() =>
      gradio.dispatch("clear_status", gradio.shared.loading_status)}
  />

  {#if gradio.props.mode == "receive" && gradio.props.modality === "video"}
    <StaticVideo
      bind:value={gradio.props.value}
      {on_change_cb}
      label={gradio.shared.label}
      show_label={gradio.shared.show_label}
      {server}
      rtc_configuration={gradio.props.rtc_configuration}
      on:tick={() => gradio.dispatch("tick")}
      on:error={({ detail }) => gradio.dispatch("error", detail)}
    />
  {:else if gradio.props.mode == "receive" && gradio.props.modality === "audio"}
    <StaticAudio
      bind:value={gradio.props.value}
      {on_change_cb}
      label={gradio.shared.label}
      show_label={gradio.shared.show_label}
      {server}
      rtc_configuration={gradio.props.rtc_configuration}
      icon={gradio.props.icon}
      icon_button_color={gradio.props.icon_button_color}
      pulse_color={gradio.props.pulse_color}
      icon_radius={gradio.props.icon_radius}
      i18n={gradio.i18n}
      on:tick={() => gradio.dispatch("tick")}
      on:error={({ detail }) => gradio.dispatch("error", detail)}
    />
  {:else if (gradio.props.mode === "send-receive" || gradio.props.mode == "send") && (gradio.props.modality === "video" || gradio.props.modality == "audio-video")}
    <Video
      bind:value={gradio.props.value}
      label={gradio.shared.label}
      show_label={gradio.shared.show_label}
      active_source={"webcam"}
      include_audio={gradio.props.modality === "audio-video"}
      {server}
      rtc_configuration={gradio.props.rtc_configuration}
      time_limit={gradio.props.time_limit}
      mode={gradio.props.mode}
      track_constraints={gradio.props.track_constraints}
      rtp_params={gradio.props.rtp_params}
      {on_change_cb}
      {reject_cb}
      icon={gradio.props.icon}
      icon_button_color={gradio.props.icon_button_color}
      pulse_color={gradio.props.pulse_color}
      icon_radius={gradio.props.icon_radius}
      button_labels={gradio.props.button_labels}
      connection_state={gradio.props.connection_state}
      full_screen={gradio.props.full_screen}
      on:clear={() => gradio.dispatch("clear")}
      on:play={() => gradio.dispatch("play")}
      on:pause={() => gradio.dispatch("pause")}
      on:upload={() => gradio.dispatch("upload")}
      on:stop={() => gradio.dispatch("stop")}
      on:end={() => gradio.dispatch("end")}
      on:start_recording={() => gradio.dispatch("start_recording")}
      on:stop_recording={() => gradio.dispatch("stop_recording")}
      on:tick={() => gradio.dispatch("tick")}
      on:error={({ detail }) => gradio.dispatch("error", detail)}
      i18n={gradio.i18n}
      stream_handler={(...args) => gradio.shared.client.stream(...args)}
    >
      <UploadText i18n={gradio.i18n} type="video" />
    </Video>
  {:else if (gradio.props.mode === "send-receive" || gradio.props.mode === "send") && gradio.props.modality === "audio"}
    <InteractiveAudio
      bind:value={gradio.props.value}
      {on_change_cb}
      label={gradio.shared.label}
      show_label={gradio.shared.show_label}
      {server}
      rtc_configuration={gradio.props.rtc_configuration}
      time_limit={gradio.props.time_limit}
      track_constraints={gradio.props.track_constraints}
      mode={gradio.props.mode}
      rtp_params={gradio.props.rtp_params}
      i18n={gradio.i18n}
      icon={gradio.props.icon}
      {reject_cb}
      icon_button_color={gradio.props.icon_button_color}
      icon_radius={gradio.props.icon_radius}
      pulse_color={gradio.props.pulse_color}
      button_labels={gradio.props.button_labels}
      variant={gradio.props.variant}
      connection_state={gradio.props.connection_state}
      full_screen={gradio.props.full_screen}
      on:start_recording={() => gradio.dispatch("start_recording")}
      on:stop_recording={() => gradio.dispatch("stop_recording")}
      on:tick={() => gradio.dispatch("tick")}
      on:error={({ detail }) => gradio.dispatch("error", detail)}
      on:warning={({ detail }) => gradio.dispatch("warning", detail)}
    />
  {/if}
</Block>

<style>
  :global(.gradio-component footer) {
    display: none !important;
  }

  :global(.gradio-component footer) {
    display: none !important;
  }
</style>

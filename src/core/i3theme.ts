export type i3Theme = {
  bar: BarColors;
  client: ClientColors;
};

/*
https://i3wm.org/docs/userguide.html#client_colors
see 4.21. Changing colors

# class                 border  backgr. text    indicator child_border
client.focused          #4c7899 #285577 #ffffff #2e9ef4   #285577
client.focused_inactive #333333 #5f676a #ffffff #484e50   #5f676a
client.unfocused        #333333 #222222 #888888 #292d2e   #222222
client.urgent           #2f343a #900000 #ffffff #900000   #900000
client.placeholder      #000000 #0c0c0c #ffffff #000000   #0c0c0c

client.background       #ffffff
*/
export type ClientColors = {
  focused: ClientColor;
  focused_inactive: ClientColor;
  unfocused: ClientColor;
  urgent: ClientColor;
  placeholder: ClientColor;
  background: string; // only border
};

export type ClientColor = {
  border: string;
  background: string;
  text: string;
  indicator: string;
  child_border: string;
};

/*
https://i3wm.org/docs/userguide.html
5.17. Colors

background <color>
statusline <color>
separator <color>

<colorclass> <border> <background> <text>

background #000000
statusline #ffffff
separator #666666

focused_workspace  #4c7899 #285577 #ffffff
active_workspace   #333333 #5f676a #ffffff
inactive_workspace #333333 #222222 #888888
urgent_workspace   #2f343a #900000 #ffffff
binding_mode       #2f343a #900000 #ffffff
*/
type BarColors = {
  background: string;
  statusline: string;
  separator: string;

  focused_workspace: BarColor;
  active_workspace: BarColor;
  inactive_workspace: BarColor;
  urgent_workspace: BarColor;
  binding_mode: BarColor;
};

type BarColor = {
  border: string;
  background: string;
  text: string;
};

export function default_theme(): i3Theme {
  return {
    bar: {
      background: "#000000",
      statusline: "#ffffff",
      separator: "#666666",

      focused_workspace: {
        border: "#4c7899",
        background: "#285577",
        text: "#ffffff",
      },
      active_workspace: {
        border: "#333333",
        background: "#5f676a",
        text: "#ffffff",
      },
      inactive_workspace: {
        border: "#333333",
        background: "#222222",
        text: "#888888",
      },
      urgent_workspace: {
        border: "#2f343a",
        background: "#900000",
        text: "#ffffff",
      },
      binding_mode: {
        border: "#2f343a",
        background: "#900000",
        text: "#ffffff",
      },
    },
    client: {
      focused: {
        border: "#4c7899",
        background: "#285577",
        text: "#ffffff",
        indicator: "#2e9ef4",
        child_border: "#285577",
      },
      focused_inactive: {
        border: "#333333",
        background: "#5f676a",
        text: "#ffffff",
        indicator: "#484e50",
        child_border: "#5f676a",
      },
      unfocused: {
        border: "#333333",
        background: "#222222",
        text: "#888888",
        indicator: "#292d2e",
        child_border: "#222222",
      },
      urgent: {
        border: "#2f343a",
        background: "#900000",
        text: "#ffffff",
        indicator: "#900000",
        child_border: "#900000",
      },
      placeholder: {
        border: "#000000",
        background: "#0c0c0c",
        text: "#ffffff",
        indicator: "#000000",
        child_border: "#0c0c0c",
      },
      background: "#ffffff",
    },
  };
}

export type FlatTheme = {
  client_background: string;

  client_focused_border: string;
  client_focused_background: string;
  client_focused_text: string;
  client_focused_indicator: string;
  client_focused_cborder: string;

  client_focused_inactive_border: string;
  client_focused_inactive_background: string;
  client_focused_inactive_text: string;
  client_focused_inactive_indicator: string;
  client_focused_inactive_cborder: string;

  client_unfocused_border: string;
  client_unfocused_background: string;
  client_unfocused_text: string;
  client_unfocused_indicator: string;
  client_unfocused_cborder: string;

  client_urgent_border: string;
  client_urgent_background: string;
  client_urgent_text: string;
  client_urgent_indicator: string;
  client_urgent_cborder: string;

  client_placeholder_border: string;
  client_placeholder_background: string;
  client_placeholder_text: string;
  client_placeholder_indicator: string;
  client_placeholder_cborder: string;

  bar_background: string;
  bar_statusline: string;
  bar_separator: string;

  bar_focused_workspace_border: string;
  bar_focused_workspace_background: string;
  bar_focused_workspace_text: string;

  bar_active_workspace_border: string;
  bar_active_workspace_background: string;
  bar_active_workspace_text: string;

  bar_inactive_workspace_border: string;
  bar_inactive_workspace_background: string;
  bar_inactive_workspace_text: string;

  bar_urgent_workspace_border: string;
  bar_urgent_workspace_background: string;
  bar_urgent_workspace_text: string;

  bar_binding_mode_border: string;
  bar_binding_mode_background: string;
  bar_binding_mode_text: string;
};

export function default_flat_theme(): FlatTheme {
  return {
    client_focused_border: "#4c7899",
    client_focused_background: "#285577",
    client_focused_text: "#ffffff",
    client_focused_indicator: "#2e9ef4",
    client_focused_cborder: "#285577",

    client_focused_inactive_border: "#333333",
    client_focused_inactive_background: "#5f676a",
    client_focused_inactive_text: "#ffffff",
    client_focused_inactive_indicator: "#484e50",
    client_focused_inactive_cborder: "#5f676a",

    client_unfocused_border: "#333333",
    client_unfocused_background: "#222222",
    client_unfocused_text: "#888888",
    client_unfocused_indicator: "#292d2e",
    client_unfocused_cborder: "#222222",

    client_urgent_border: "#2f343a",
    client_urgent_background: "#900000",
    client_urgent_text: "#ffffff",
    client_urgent_indicator: "#900000",
    client_urgent_cborder: "#900000",

    client_placeholder_border: "#000000",
    client_placeholder_background: "#0c0c0c",
    client_placeholder_text: "#ffffff",
    client_placeholder_indicator: "#000000",
    client_placeholder_cborder: "#0c0c0c",
    client_background: "#ffffff",

    bar_background: "#000000",
    bar_statusline: "#ffffff",
    bar_separator: "#666666",

    bar_focused_workspace_border: "#4c7899",
    bar_focused_workspace_background: "#285577",
    bar_focused_workspace_text: "#ffffff",

    bar_active_workspace_border: "#333333",
    bar_active_workspace_background: "#5f676a",
    bar_active_workspace_text: "#ffffff",

    bar_inactive_workspace_border: "#333333",
    bar_inactive_workspace_background: "#222222",
    bar_inactive_workspace_text: "#888888",

    bar_urgent_workspace_border: "#2f343a",
    bar_urgent_workspace_background: "#900000",
    bar_urgent_workspace_text: "#ffffff",

    bar_binding_mode_border: "#2f343a",
    bar_binding_mode_background: "#900000",
    bar_binding_mode_text: "#ffffff",
  };
}

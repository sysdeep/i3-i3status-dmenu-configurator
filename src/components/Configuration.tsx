import type { FlatTheme } from "../core/i3theme";

type Props = {
  colors: FlatTheme;
};

export default function Configuration({ colors }: Props) {
  const config = make_config_example(colors);

  return (
    <div id='configuration'>
      <h2>~/.config/i3/config</h2>
      <div>
        <pre id='output-i3'>{config}</pre>
        {/* <h2>~/.config/i3status/config</h2>
        <pre id='output-i3status'>loading...</pre> */}
      </div>

      {/* <div id="save-load">
        <button>Import JSON</button>
        <button>Export JSON</button>
      </div> */}
    </div>
  );
}

function make_config_example(colors: FlatTheme): string {
  return `
# class                 border  bground text    indicator child_border
client.focused          ${colors.client_focused_border} ${colors.client_focused_background} ${colors.client_focused_text} ${colors.client_focused_indicator}   ${colors.client_focused_cborder}
client.focused_inactive ${colors.client_focused_inactive_border} ${colors.client_focused_inactive_background} ${colors.client_focused_inactive_text} ${colors.client_focused_inactive_indicator}   ${colors.client_focused_inactive_cborder}
client.unfocused        ${colors.client_unfocused_border} ${colors.client_unfocused_background} ${colors.client_unfocused_text} ${colors.client_unfocused_indicator}   ${colors.client_unfocused_cborder}
client.urgent           ${colors.client_urgent_border} ${colors.client_urgent_background} ${colors.client_urgent_text} ${colors.client_urgent_indicator}   ${colors.client_urgent_cborder}
client.placeholder      ${colors.client_placeholder_border} ${colors.client_placeholder_background} ${colors.client_placeholder_text} ${colors.client_placeholder_indicator}   ${colors.client_placeholder_cborder}

client.background       ${colors.client_background}

bar {
  colors {
    background ${colors.bar_background}
    statusline ${colors.bar_statusline}
    separator  ${colors.bar_separator}
    
    focused_workspace  ${colors.bar_focused_workspace_border} ${colors.bar_focused_workspace_background} #${colors.bar_focused_workspace_text}
    active_workspace   ${colors.bar_active_workspace_border} ${colors.bar_active_workspace_background} #${colors.bar_active_workspace_text}
    inactive_workspace ${colors.bar_inactive_workspace_border} ${colors.bar_inactive_workspace_background} #${colors.bar_inactive_workspace_text}
    urgent_workspace   ${colors.bar_urgent_workspace_border} ${colors.bar_urgent_workspace_background} #${colors.bar_urgent_workspace_text}
    binding_mode       ${colors.bar_binding_mode_border} ${colors.bar_binding_mode_background} #${colors.bar_binding_mode_text}
  }
}
`;

  // bindsym $mod+d exec "dmenu_run -nf '#${colors.dmenu.normal.foreground}' -nb '#${colors.dmenu.normal.background}' -sb '#${colors.dmenu.selected.background}' -sf '#${colors.dmenu.selected.foreground}' -fn 'monospace-10' -p 'dmenu prompt &gt;'"`;
}

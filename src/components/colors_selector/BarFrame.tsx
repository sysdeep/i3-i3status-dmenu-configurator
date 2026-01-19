import type { Colors } from "../../core/i3theme";
import ColorInput from "../ColorInput";
import { makeColorProp } from "./ColorProperty";
import SelectorsRow from "./SelectorsRow";

type Props = {
  colors: Colors;
  onChange: (key: string, value: string) => void;
};

export default function BarFrame({ colors, onChange }: Props) {
  const focused = [
    makeColorProp("bar_focused_workspace_border", colors.bar_focused_workspace_border),
    makeColorProp("bar_focused_workspace_background", colors.bar_focused_workspace_background),
    makeColorProp("bar_focused_workspace_text", colors.bar_focused_workspace_text),
  ];

  const active = [
    makeColorProp("bar_active_workspace_border", colors.bar_active_workspace_border),
    makeColorProp("bar_active_workspace_background", colors.bar_active_workspace_background),
    makeColorProp("bar_active_workspace_text", colors.bar_active_workspace_text),
  ];

  const inactive = [
    makeColorProp("bar_inactive_workspace_border", colors.bar_inactive_workspace_border),
    makeColorProp("bar_inactive_workspace_background", colors.bar_inactive_workspace_background),
    makeColorProp("bar_inactive_workspace_text", colors.bar_inactive_workspace_text),
  ];

  const urgent = [
    makeColorProp("bar_urgent_workspace_border", colors.bar_urgent_workspace_border),
    makeColorProp("bar_urgent_workspace_background", colors.bar_urgent_workspace_background),
    makeColorProp("bar_urgent_workspace_text", colors.bar_urgent_workspace_text),
  ];

  const binding = [
    makeColorProp("bar_binding_mode_border", colors.bar_binding_mode_border),
    makeColorProp("bar_binding_mode_background", colors.bar_binding_mode_background),
    makeColorProp("bar_binding_mode_text", colors.bar_binding_mode_text),
  ];

  return (
    <div>
      {/* <h2>i3status</h2>
      <table id='i3status-input'>
        <tr>
          <td>item</td>
          <td>bground</td>
          <td>text</td>
          <td>separator</td>
        </tr>
        <tr className='basic'>
          <td>basic</td>
          <td>
            <ColorInput onChange={(v) => onChange("bar_background", v)} value={colors.bar_background} />
          </td>
          <td>
            <ColorInput onChange={(v) => onChange("bar_statusline", v)} value={colors.bar_statusline} />
          </td>
          <td>
            <ColorInput onChange={(v) => onChange("bar_separator", v)} value={colors.bar_separator} />
          </td>
        </tr>
        <tr className='good'>
          <td>good</td>
          <td></td>
          <td>
            <input className='text jscolor' value='00FF00' />
          </td>
          <td></td>
        </tr>
        <tr className='degraded'>
          <td>degraded</td>
          <td></td>
          <td>
            <input className='text jscolor' value='FFFF00' />
          </td>
          <td></td>
        </tr>
        <tr className='bad'>
          <td>bad</td>
          <td></td>
          <td>
            <input className='text jscolor' value='FF0000' />
          </td>
          <td></td>
        </tr>
      </table> */}

      <h2>i3status bar</h2>
      <table>
        <tbody>
          <tr>
            <td>background</td>
            <td>
              <ColorInput onChange={(v) => onChange("bar_background", v)} value={colors.bar_background} />
            </td>
          </tr>

          <tr>
            <td>statusline</td>
            <td>
              <ColorInput onChange={(v) => onChange("bar_statusline", v)} value={colors.bar_statusline} />
            </td>
          </tr>

          <tr>
            <td>separator</td>
            <td>
              <ColorInput onChange={(v) => onChange("bar_separator", v)} value={colors.bar_separator} />
            </td>
          </tr>
        </tbody>
      </table>
      <table id='i3workspaces-input'>
        <tbody>
          <tr>
            <td>item</td>
            <td>border</td>
            <td>bground</td>
            <td>text</td>
          </tr>
          <SelectorsRow title='focused' colors={focused} onChange={(p) => onChange(p.name, p.value)} />
          <SelectorsRow title='active' colors={active} onChange={(p) => onChange(p.name, p.value)} />
          <SelectorsRow title='inactive' colors={inactive} onChange={(p) => onChange(p.name, p.value)} />
          <SelectorsRow title='urgent' colors={urgent} onChange={(p) => onChange(p.name, p.value)} />
          <SelectorsRow title='binding' colors={binding} onChange={(p) => onChange(p.name, p.value)} />
        </tbody>
      </table>
    </div>
  );
}

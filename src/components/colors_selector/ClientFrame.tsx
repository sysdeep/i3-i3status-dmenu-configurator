import type { Colors } from "../../core/i3theme";
import ColorInput from "../ColorInput";
import SelectorsRow from "./SelectorsRow";
import { makeColorProp } from "./ColorProperty";

type Props = {
  colors: Colors;
  onChange: (key: string, value: string) => void;
};

export default function ClientFrame({ colors, onChange }: Props) {
  const on_input = (key: string, value: string) => {
    console.log(key, value);

    onChange(key, value);
  };

  const focused = [
    makeColorProp("client_focused_border", colors.client_focused_border),
    makeColorProp("client_focused_background", colors.client_focused_background),
    makeColorProp("client_focused_text", colors.client_focused_text),
    makeColorProp("client_focused_indicator", colors.client_focused_indicator),
    makeColorProp("client_focused_cborder", colors.client_focused_cborder),
  ];

  const inactive = [
    makeColorProp("client_focused_inactive_border", colors.client_focused_inactive_border),
    makeColorProp("client_focused_inactive_background", colors.client_focused_inactive_background),
    makeColorProp("client_focused_inactive_text", colors.client_focused_inactive_text),
    makeColorProp("client_focused_inactive_indicator", colors.client_focused_inactive_indicator),
    makeColorProp("client_focused_inactive_cborder", colors.client_focused_inactive_cborder),
  ];

  const unfocused = [
    makeColorProp("client_unfocused_border", colors.client_unfocused_border),
    makeColorProp("client_unfocused_background", colors.client_unfocused_background),
    makeColorProp("client_unfocused_text", colors.client_unfocused_text),
    makeColorProp("client_unfocused_indicator", colors.client_unfocused_indicator),
    makeColorProp("client_unfocused_cborder", colors.client_unfocused_cborder),
  ];

  const urgent = [
    makeColorProp("client_urgent_border", colors.client_urgent_border),
    makeColorProp("client_urgent_background", colors.client_urgent_background),
    makeColorProp("client_urgent_text", colors.client_urgent_text),
    makeColorProp("client_urgent_indicator", colors.client_urgent_indicator),
    makeColorProp("client_urgent_cborder", colors.client_urgent_cborder),
  ];

  const placeholder = [
    makeColorProp("client_placeholder_border", colors.client_placeholder_border),
    makeColorProp("client_placeholder_background", colors.client_placeholder_background),
    makeColorProp("client_placeholder_text", colors.client_placeholder_text),
    makeColorProp("client_placeholder_indicator", colors.client_placeholder_indicator),
    makeColorProp("client_placeholder_cborder", colors.client_placeholder_cborder),
  ];

  return (
    <div>
      <h2>i3 titles - client</h2>
      <table id='i3-input'>
        <tbody>
          <tr>
            <td>item</td>
            <td title='line above and below title'>border</td>
            <td title='background color'>bground</td>
            <td title='color of text'>text</td>
            <td title='border color indicating where a new window will open'>indicator</td>
            <td title='line around window content'>child_border</td>
          </tr>
          <SelectorsRow title='focused' colors={focused} onChange={(p) => on_input(p.name, p.value)} />
          <SelectorsRow title='inactive' colors={inactive} onChange={(p) => on_input(p.name, p.value)} />
          <SelectorsRow title='unfocused' colors={unfocused} onChange={(p) => on_input(p.name, p.value)} />
          <SelectorsRow title='urgent' colors={urgent} onChange={(p) => on_input(p.name, p.value)} />
          <SelectorsRow title='placeholder' colors={placeholder} onChange={(p) => on_input(p.name, p.value)} />
          <tr className='window'>
            <td title='space around constrained window (e.g. terminals)'>window</td>
            <td></td>
            <td>
              <ColorInput onChange={(v) => onChange("client_background", v)} value={colors.client_background} />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

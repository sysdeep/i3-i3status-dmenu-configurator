import ColorInput from "../ColorInput";
import type { ColorProperty } from "./ColorProperty";

type Props = {
  title: string;
  colors: ColorProperty[];
  onChange: (value: ColorProperty) => void;
};

export default function SelectorsRow({ title, colors, onChange }: Props) {
  const rows = colors.map((r, i) => {
    return (
      <td key={i}>
        <ColorInput onChange={(v) => onChange({ name: r.name, value: v })} value={r.value} />
      </td>
    );
  });

  return (
    <tr>
      <td>{title}</td>
      {rows}
      {/* <td>
      <ColorInput onChange={(v) => on_input("client_focused_border", v)} value={colors.client_focused_border} />
    </td>
    <td>
      <ColorInput onChange={(v) => on_input("client_focused_background", v)} value={colors.client_focused_background} />
    </td>
    <td>
      <ColorInput onChange={(v) => on_input("client_focused_text", v)} value={colors.client_focused_text} />
    </td>
    <td>
      <ColorInput onChange={(v) => on_input("client_focused_indicator", v)} value={colors.client_focused_indicator} />
    </td>
    <td>
      <ColorInput onChange={(v) => on_input("client_focused_cborder", v)} value={colors.client_focused_cborder} />
    </td> */}
    </tr>
  );
}

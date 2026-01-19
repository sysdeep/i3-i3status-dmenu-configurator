import { useState } from "react";
import type { Theme } from "../../core/i3theme";

type Props = {
  theme: Theme;
  onChange: (t: Theme) => void;
};

export default function SpecV1({ theme, onChange }: Props) {
  const [editableTheme, setEditableTheme] = useState<string>(JSON.stringify(theme, null, "  "));
  const on_edit = (v: string) => {
    setEditableTheme(v);
  };

  const on_apply = () => {
    const th = JSON.parse(editableTheme);
    onChange(th);
  };

  const on_refresh = () => {
    setEditableTheme(JSON.stringify(theme, null, "  "));
  };

  return (
    <div>
      <h2>Spec v1</h2>
      <div>
        <textarea
          rows={20}
          style={{ width: "100%" }}
          onChange={(e) => on_edit(e.target.value)}
          value={editableTheme}
        ></textarea>
        <button onClick={() => on_refresh()}>refresh</button>
        <button onClick={() => on_apply()}>apply</button>
      </div>
    </div>
  );
}

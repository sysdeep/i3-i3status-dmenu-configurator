import { useState } from "react";
import type { Theme } from "../../core/i3theme";
import Config from "./Config";
import SpecV1 from "./SpecV1";

type Props = {
  theme: Theme;
  onChange: (t: Theme) => void;
};

const PAGE_CONFIG = 1;
const PAGE_SPEC_V1 = 2;

export default function Configuration({ theme, onChange }: Props) {
  const [page, setPage] = useState<number>(PAGE_CONFIG);
  return (
    <div id='configuration'>
      <button disabled={page === PAGE_CONFIG} onClick={() => setPage(PAGE_CONFIG)}>
        Config
      </button>
      <button disabled={page === PAGE_SPEC_V1} onClick={() => setPage(PAGE_SPEC_V1)}>
        Spec
      </button>

      {page === PAGE_CONFIG && <Config colors={theme.colors} />}
      {page === PAGE_SPEC_V1 && <SpecV1 theme={theme} onChange={onChange} />}
    </div>
  );
}

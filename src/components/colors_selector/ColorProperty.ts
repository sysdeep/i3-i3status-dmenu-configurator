export type ColorProperty = {
  name: string;
  value: string;
};

export function makeColorProp(key: string, value: string): ColorProperty {
  return { name: key, value: value };
}

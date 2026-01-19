import type { Theme } from "../../core/i3theme";

// TODO: validation
export function from_json_v1(data: any): Theme {
  return {
    description: data["description"],
    colors: data["colors"],
  };
}

export function to_json_v1(theme: Theme): any {
  return {
    ...theme,
  };
}

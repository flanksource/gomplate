declare module "virtual:gomplate-reference" {
  export interface Section {
    id: string;
    title: string;
    level: number;
    markdown: string;
    html: string;
  }
  const reference: {
    spec: import("@flanksource/gomplate").GomplateSpec;
    docs: Section[];
    concepts: Section[];
    cel: Section[];
    gotemplate: Section[];
  };
  export default reference;
}

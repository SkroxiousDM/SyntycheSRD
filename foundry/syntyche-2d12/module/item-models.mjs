// What Foundry saves for each kind of rules entry: Descriptors, Playbooks and Focuses.
const { ArrayField, BooleanField, HTMLField, NumberField, ObjectField, SchemaField, StringField } = foundry.data.fields;

/** Make a group of fields of one kind, such as text("name", "pool"). */
const group = Field => (...names) => Object.fromEntries(names.map(name => [name, new Field()]));
const text = group(StringField);
const html = group(HTMLField);
const listOf = fields => new ArrayField(new SchemaField(fields));
const tags = () => ({ tags: listOf(text("name", "power", "compel")) });
const abilities = () => ({
  abilities: listOf({
    ...text("id", "name", "tier"),
    major: new BooleanField(),
    capstone: new BooleanField(),
    ...html("trigger", "cost", "benefit", "limit"),
    modules: new ArrayField(new StringField()),
    gmNotes: new ArrayField(new StringField())
  })
});

class DescriptorData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return { ...text("key", "description", "identity", "pool", "instinct", "hook"), ...tags() };
  }
}

class PlaybookData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      ...text("key", "description", "edge", "anchorSkill", "suggestedSkills", "xpTrigger"),
      ...html("tagIntro"),
      pools: new ObjectField(),
      edgeOptions: listOf({ note: new StringField(), edge: new ObjectField() }),
      ...tags(),
      sharedRules: listOf({ ...text("name"), ...html("text") }),
      // Only the Adept has one. Its table is rows of plain text.
      coreFeature: new SchemaField({
        ...text("name"),
        ...html("intro", "trigger", "cost", "benefit", "limit", "conflictRule"),
        columns: new ArrayField(new StringField()),
        rows: new ArrayField(new ArrayField(new StringField()))
      }, { required: false, nullable: true, initial: null }),
      ...abilities()
    };
  }
}

class FocusData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return { ...text("key", "category", "description", "pcLink", "note"), number: new NumberField(), weird: new BooleanField(), ...tags(), ...abilities() };
  }
}

export const ITEM_MODELS = { descriptor: DescriptorData, playbook: PlaybookData, focus: FocusData };

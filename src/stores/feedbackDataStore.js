import { defineStore } from "pinia";
import { metaDataStore } from "./metaDataStore";

export const feedbackDataStore = defineStore("feedbackDataStore", {
  state: () => ({
    data: {
      Kön: "",
      ID: "",
      link: "",
      node_word: "",
      Parti: "",
      source: "",
      Talare: "",
      År: 0,
      Data: "",
    },
  }),

  actions: {
    getFeedbackVariables: (data) => {
      const { records, persons } = metaDataStore().dataVersionTexts();

      const feedbackVariables = {
        Protokoll: data.protocol.substring(0, data.protocol.lastIndexOf(" ")),
        Kön: data.gender,
        Parti: data.party,
        År: data.year,
        Talare: data.speaker,
        Data: `${records} ${persons}`,
      };
      return feedbackVariables;
    },
  },
});

//personVersionText

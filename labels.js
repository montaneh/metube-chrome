// Called only for interface copy. Follow the actual text during language changes,
// even if YouTube has not updated the document's lang attribute yet.
const MeTubeLabels = (() => {
  function rename(value, brand = false) {
    if (brand) value = value.replace(/\byoutube\b(?!\.\w)/gi, "MeTube");
    return value
      // Keep the possessive 的, and avoid unrelated words such as 迷你播放器.
      .replace(/(?<!迷)[你您](?![们們])/g, "我")
      .replace(/\byou(['’])(ve|re|ll|d)\b/gi, (_, mark, verb) =>
        "I" + mark + (verb.toLowerCase() === "re" ? "m" : verb.toLowerCase()))
      .replace(/\byou are\b/gi, "I am")
      .replace(/\byou(?=\s+(?:can|could|will|may|should|have|want|need|choose|upload|provide|add|use|share)\b)/gi, "I")
      .replace(/\byou(r?)\b(?!\.\w)/gi, (word, possessive) => {
        const replacement = possessive ? "My" : "Me";
        return word[0] === "y" ? replacement.toLowerCase() : replacement;
      });
  }
  return { rename };
})();

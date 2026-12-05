const Astro = {
  arguments() {
    return ["check", "--minimumFailingSeverity", "warning"];
  },
};

module.exports = { Astro };

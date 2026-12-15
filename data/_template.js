/* TEMPLATE for a new subject card (this file is NOT loaded by the site).
   1) Copy it to data/<your-subject>.js   2) edit the details   3) add  <script src="data/<your-subject>.js"></script>  in index.html
      (and the same file name in the ASSETS list of sw.js so it works offline)
   term : "3-1" | "3-2" | "4-1" | "4-2"        stage : "pre" (Prefinals) | "fin" (Finals)
   Question format: [ "question", ["A","B","C","D"], correctIndex(0-3), "hint / where to find it" ] */
window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "example-pre",
  term: "3-2",
  stage: "pre",
  code: "EX",
  course: "IT0000",
  title: "Example Subject",
  icon: "📚",
  color: "#4fd1c5",
  description: "Short description shown on the card.",
  source: "Handouts 01 & 02",
  boss: { name: "The Example Boss", icon: "👾" },
  questions: [
    ["Sample question?", ["Right", "Wrong", "Wrong", "Wrong"], 0, "Handout 01, page 1."]
  ]
});

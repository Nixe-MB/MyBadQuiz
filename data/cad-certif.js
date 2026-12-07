window.SUBJECTS = window.SUBJECTS || [];
window.SUBJECTS.push({
  id: "solidedge",
  code: "SE - CAD Certification",
  course: "Solid Edge - CAD Certification",
  title: "Solid Edge - CAD Certification",
  icon: "🎓",
  color: "#6aa6d8",
  description: "Solid Edge questions and answers covering part modeling, assemblies, drafting, sketching, and sheet metal.",
  source: "User-provided solidedge.txt",
  boss: { name: "The Solid Edge Specialist", icon: "🧩" },
  questions: [
    ["Which of the following is a true statement about editing PMI dimensions to drive the size and shape of 3D solid models?", ["This capability is available in a hybrid (Synchronous and Ordered) modeling environment", "This capability is available only in Ordered modeling", "This capability is available only in Synchronous modeling", "PMI dimensions cannot drive 3D model geometry"], 0, ""],

    ["Open Clamp.asm and finish assembling as shown in the assembly instructions. With the Clamp assembly in the fully closed and locked position, what is the Z value for Center of Mass?", ["14-15", "16-17", "17-18", "15-16"], 3, ""],

    ["Regarding the sweep feature, which of the following sentences is incorrect?", ["Sweep features need only one section", "Sweep features need exactly two sections", "Sweep features need to have more than two sections", "Sweep features do not require a path"], 2, ""],

    ["Regarding Feature Libraries in Synchronous and Ordered Modeling, which statement is incorrect? [NO ANSWER PROVIDED IN SOURCE TXT]", ["No answer provided in source TXT", "Cannot be determined from the supplied text", "Requires the referenced Solid Edge model or missing context", "Not specified"], -1, "No answer is supplied in the TXT; this item has no correct option."],

    ["Which of the following statements is incorrect?", ["Ordered modeling features can be transferred to Synchronous modeling only", "Synchronous modeling features cannot be transferred to Ordered modeling", "Synchronous and Ordered features cannot exist in one part", "Synchronous modeling features can be transferred to Ordered modeling"], 3, ""],

    ["Which Design Intent relationship is not enabled by default? [NO ANSWER PROVIDED IN SOURCE TXT]", ["No answer provided in source TXT", "Cannot be determined from the supplied text", "Requires the referenced Solid Edge model or missing context", "Not specified"], -1, "No answer is supplied in the TXT; this item has no correct option."],

    ["Before editing the mathematical formula in a dimension of a synchronous part, the dimension must be changed to______________.", ["a reference plane", "a driven dimension", "a variable table", "a locked dimension"], 3, ""],

    ["In the part environment, if you want to add color to the model, what command Is used?", ["View Override", "Styles Dialog Box", "Part Painter", "Feature Pathfinder"], 2, ""],

    ["Regarding Feature Libraries in Synchronous and Ordered Modeling, which statement is incorrect? [NO ANSWER PROVIDED IN SOURCE TXT]", ["No answer provided in source TXT", "Cannot be determined from the supplied text", "Requires the referenced Solid Edge model or missing context", "Not specified"], -1, "No answer is supplied in the TXT; this item has no correct option."],

    ["In the assembly environment, which of the following is not a selection mode?", ["Edge priority", "Face priority", "Feature priority", "Line priority"], 3, ""],

    ["The default text height for dimensions is set in the ____________________.", ["Feature Pathfinder", "Property Text", "Styles Dialog Box", "Drawing View"], 2, ""],

    ["Select the answer that is not a type of motor that can be defined in Solid Edge to simulate motion in an assembly.", ["Spring Motor", "Nonlinear Motor", "Linear Motor", "Rotational Motor"], 1, ""],

    ["Which key must be pressed, along with the middle mouse button (Scroll wheel), to pan the model in the graphics window?", ["Alt", "Spacebar", "Ctrl", "Shift"], 3, ""],

    ["For long narrow parts like a shaft, what method is used to graphically remove the center portion to fit on a drawing sheet?", ["Add Section View", "Add Detail View", "Add Broken View", "Add Auxiliary View"], 2, ""],

    ["When placing an assembly on a drawing sheet, the default view is:", ["Top", "Front", "Isometric", "Right"], 2, ""],

    ["In the Draft environment, which of the following types of tables cannot be created?", ["Variable Table", "Parts List", "Revision Table", "Bend Table"], 0, ""],

    ["To place an exploded view of an assembly on a Drawing Sheet, ___________________.", ["the parts must be individually inserted into the drawing", "the assembly must be converted into a part", "the explosion must first be saved in the Assembly file as a configuration", "the exploded view must be recreated in the Draft environment"], 2, ""],

    ["Among the drawing views created using the drawing view layout option, which view has no alignment relationship?", ["Front view", "Top view", "Isometric view", "Right view"], 2, ""],

    ["Regarding assembling parts, which is a false statement?", ["The offset value can be positive or negative", "The offset value cannot be negative", "The offset value must always be zero", "An offset cannot be applied to a Mate relationship"], 1, ""],

    ["Open Clamp.asm and finish assembling as shown in the assembly instructions. With the Clamp assembly in the fully Opened and unlocked position, what is the Z value for Center of Mass? [SOURCE ANSWER INCOMPLETE: TXT only says “not 22-23”]", ["No answer provided in source TXT", "Cannot be determined from the supplied text", "Requires the referenced Solid Edge model or missing context", "Not specified"], -1, "The TXT only says “not 22-23”; it does not give the correct Z-value."],

    ["How can you edit a part in the context of an assembly?", ["Right-click and select \"Edit\" from the list or left-click twice", "Explode the assembly and edit the component", "Use the Draft environment only", "Convert the component to a sheet metal part"], 0, ""],

    ["When the initial part is added to a new assembly, ___________________________.", ["Solid Edge automatically aligns the part reference planes with the assembly reference planes and adds a grounded relationship", "All reference planes are deleted", "The first part remains completely unconstrained", "The first part is automatically placed in an exploded position"], 0, ""],

    ["Which of the assembly relationship can be used to constrain a square peg in an “S” curved slot and allow it to be dragged within the boundaries of the slot?", ["Tangent", "Mate", "path", "Fastened"], 2, ""],

    ["Which of the following is a false statement about using PMI dimensions in synchronous sheet metal?", ["PMI dimensions only annotate flat patterns", "PMI dimensions cannot be used in sheet metal", "PMI dimensions can be used to drive the thickness of a sheet metal tab.", "PMI dimensions automatically create bends"], 2, ""],

    ["When placing a new flange, which is not a material side option?", ["Bend outside", "Material side", "Bend center", "Bend inside"], 3, ""],

    ["What command is used to create these Sheet Metal Features?", ["Contoured Flange", "Tab", "Dimple", "Miter"], 2, ""],

    ["What command is used to create these Sheet Metal Features?", ["Contoured Flange", "Miter", "Dimple", "Tab"], 1, ""],

    ["Which feature is represented as a deformed feature in the flat pattern?", ["Tab", "Dimple", "Contoured Flange", "Bead"], 3, ""],

    ["What command is used to create these Sheet Metal Features?", ["Dimple", "Tab", "Louver", "Contoured Flange"], 2, ""],

    ["How do you place a hole through the side of a cylinder?", ["Sweep", "Click the Hole function, hover over the cylinder and press F3 to make a tangential hole", "Revolve", "Extrude"], 1, ""],

    ["When you copy a group of faces or features, what happens to the original faces?", ["Nothing, they will not change", "The original faces are automatically moved", "The original faces are hidden", "The original faces are deleted"], 0, ""],

    ["What feature is used to transform a solid cube into an open cube as shown?", ["Thicken", "Shell", "Draft", "Thin Wall"], 3, ""],

    ["To resolve a selected region into a round part in synchronous mode, __________.", ["Use the Hole command to create the round part", "Use the Draft command to revolve the region", "Drag the steering wheel to an edge and select the torus to revolve", "Use the Mirror command to create the round part"], 2, ""],

    ["Model the part and calculate the volume. Choose the correct range that your answer falls within. Drawing views are third angle projection.", ["258700 - 260000", "256100 - 258700", "255000 - 257000", "253000 - 255000"], 1, ""],

    ["What assembly relationship is used to \"glue\" two faces together? (like lid on a box)", ["Fastened", "Path", "Mate", "Tangent"], 2, ""],

    ["what command would you use to manually rotate a under-constrained wheel in vehicle assembly?", ["Reposition Component", "Drag Component", "Rotate Component", "Move Component"], 1, ""],

    ["To add a gap between faces that are currently mated together, ____________", ["Select the Mate relationship and edit the offset value", "Ground both components", "Delete the Mate and reinsert the part", "Apply a Fastened relationship"], 0, ""],

    ["Open Storage_Box and finish assembling as shown in the assembly instructions. What is the Z value for Center of Mass?", ["23-24", "Slider mate", "Revolute mate", "Fastened"], 0, ""],

    ["Which Relate Command would you use to align the center point of the circle with the midpoints of the lines, putting it directly in the middle of the rectangle?", ["Concentric", "Parallel", "Equal", "Horizontal/Vertical"], 3, ""],

    ["Which key must be pressed, along with the middle mouse (Scroll wheel), to pan the model in the graphics window?", ["Alt", "Spacebar", "Ctrl", "Shift"], 3, ""],

    ["In Solid Edge, what does the purple dimension represent in the Solid Edge?", ["Angular Dimension", "Reference Dimension", "Driving Dimension", "Driven Dimension"], 3, ""],

    ["What shortcut key enables from Normal Select to Add/Remove Mode?", ["Alt", "Spacebar", "Ctrl", "Shift"], 1, ""],

    ["Which of the following is not a face relationship?", ["Concentric", "Angle", "Mate", "Tangent"], 1, ""],

    ["In the part environment, what is the area that displays model features?", ["Pathfinder", "Property Manager", "Feature Pathfinder", "Assembly Navigator"], 2, ""],

    ["What select tool mode would enable you to select a face, and if the face is picked again, would deselect the face?", ["Single Select", "Add/Remove", "Edge Select", "Normal Select"], 1, ""],

    ["Part Painter is found on which Tab?", ["Inspect", "View", "Home", "Sketch"], 1, ""],

    ["Which type of reference plane is not created by the user in synchronous mode?", ["Parallel reference plane", "Base Reference Plane", "Angled reference plane", "User-created reference plane"], 1, ""],

    ["Which of the following is not a method to lock to a sketch plane?", ["Select a planar face as the sketch plane", "Right-click the existing sketch in the Pathfinder and select the Lock Sketch Plane", "Use the Lock Sketch Plane command", "Select the sketch plane before drawing"], 1, ""],

    ["What is the first step in creating a sketch in synchronous mode?", ["Insert a drawing view", "Choose a material", "Select a sketch command from the drawing group", "Create an assembly relationship"], 2, ""],

    ["Smart dimension cannot be used to annotate which of the following?", ["Area", "Radius", "Angle", "Length"], 0, ""],

    ["Draw the sketch shown and calculate the area of the shaded region. Choose the correct range that your answer falls within.", ["1251 - 1263", "1240 - 1250", "1276 - 1288", "1263 - 1275"], 0, ""],

    ["The single operation used to intersect the two lines is _______.", ["Extend", "Trim", "Trim Corner", "Split"], 2, ""],

    ["Draw the sketch shown and calculate the area of the shaded region. Choose the correct range that your answer falls within.", ["21800 - 22000", "21900 - 22099", "22401 - 22700", "22100 - 22400"], 3, ""],

    ["Which of the following is not a Boolean operation function?", ["Divide", "Intersect", "Subtract", "Union"], 0, ""],

    ["Which type of hole cannot be created using the hole command?", ["Simple Hole", "Pilot Hole", "Counterbore", "Countersink"], 1, ""],

    ["What is the main function of the Add Body command?", ["Add another solid in the part environment", "Create a sheet metal bend", "Remove material from an existing solid", "Create a drawing view"], 0, ""],

    ["When using the radial menu, you can customize how many sets of shortcut keys?", ["8", "12", "4", "16"], 3, ""],

    ["Which numbered feature represents a Bend Relief?", ["4", "3", "2", "1"], 1, ""],

    ["What command is used to create this Sheet Metal Feature using a single line as input?", ["Dimple", "Miter", "Offset", "Louver"], 2, ""],

    ["In sheet metal. When placing a new flange, which is not a material side option?", ["Bend Tangent", "Bend Center", "Bend Inside", "Bend Outside"], 2, ""],

    ["Which two commands can form a starting feature in Sheet Metal?", ["Tab or Contoured Flange", "Hole or Slot", "Dimple or Bead", "Miter or Louver"], 0, ""],

    ["Which of the following is not a true statement?", ["PMI dimensions only apply to assembly components", "PMI dimensions can be used to drive the thickness of a sheet metal tab.", "PMI dimensions automatically create a flat pattern", "PMI dimensions cannot be used to drive sheet metal geometry"], 1, ""],

    ["Which of the following is not an assembly relationship type?", ["Path", "Tangent", "Mate", "Fixed"], 3, ""],

    ["Model the part and calculate the volume. Choose the correct range that your answer falls within. Drawing views are third angle projection.", ["39301 - 39700", "38910 - 39300", "39701 - 40100", "38000 - 38909"], 1, ""],

    ["Open 3301.par (A). Remove the material shown in figure (B). Figure (C) defines the cutting plane. Calculate the resulting volume. Choose the correct range that your answer falls within.", ["132300 - 133600", "131500 - 132299", "130000 - 131500", "133601 - 135000"], 0, ""],

    ["When dragging a synchronous face, the option for how the connected faces react are ____.", ["Revolve", "Extend/Trim, Tip, or Lift", "Extrude", "Sweep"], 1, ""],

    ["In the hole command, which standard is not valid?", ["ASME Metric", "ISO", "DIN", "ANSI"], 0, ""],

    ["In synchronous modeling, what happens to an extruded feature if you delete the profile sketch used to create it?", ["The feature is automatically deleted", "The solid becomes a surface body", "Nothing", "The profile is restored"], 2, ""],

    ["Which of the following commands does not create a deformed feature?", ["Dimple", "Bead", "Louver", "Etch"], 3, ""],

    ["Which of the following is the thickest Sheet Metal Gage", ["16 gage", "12 gage", "8 gage", "10 gage"], 2, ""],

    ["When dragging an under-constrained part in an assembly, which motion analysis is used to push another under-constrained part when the dragged part collides with it?", ["Static Motion", "Kinematic Lock", "Rigid Motion", "Physical Motion"], 3, ""],

    ["What assembly relationship type can be established on an assembly sketch to limit travel of an under-constrained part?", ["Tangent", "Fastened", "Path", "Mate"], 2, ""],

    ["A material callout can be extracted from a model in a drawing view using _____.", ["Property Text", "Feature Pathfinder", "Styles Dialog Box", "Parts List"], 0, ""],

    ["In the image, which Figure represents the Third Angle Projection Method?", ["Fig. 1", "Fig. 4", "Fig. 3", "Fig. 2"], 0, ""],

    ["In the following image, using Horizontal/Vertical Smart dimension, which key do you press to create the aligned 35mm dimension?", ["Alt Key", "Ctrl Key", "Shift Key", "Spacebar"], 0, ""]
  ]
});
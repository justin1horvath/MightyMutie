# Mutie Creator – Game Overview

## High Concept

Mutie Creator is a simple browser-based character customizer.  
Players create cute and weird creatures called **Muties** by mixing and matching 3D body parts (built in Blender) into fun combinations.

Each Mutie is defined by:
- A **body** (base model)
- A set of **modular body parts** (paws, eyes, horns, tails, wings, etc.)
- Future: **colors**, **materials**, and **animations**

The core goal is to let players explore combinations and quickly see their custom Mutie in 3D.

---

## Player Experience

From the player’s perspective:

1. Choose a **base body type** (e.g., bird, cat, lizard).
2. The chosen body determines:
   - How many attachment slots exist (e.g., 2 paws vs. 4 paws)
   - Where those slots are positioned in 3D space.
3. For each slot, the player picks compatible **body parts**:
   - Paws / legs
   - Eyes
   - Horns
   - Tail
   - Ears, wings, etc. (future)
4. The Mutie updates live in the 3D view as parts are added/changed.
5. (Future) The player can:
   - Adjust colors / materials with a color picker.
   - Trigger simple animations (idle, hop, blink).
   - Save or export the Mutie for use in other scenes.

---

## Core Loop

This isn’t a traditional “win/lose” game. The core loop is:

1. **Select / modify parts**  
   The player chooses a body and body parts from UI menus.
2. **Update Mutie configuration**  
   The app updates the Mutie object with the new choices.
3. **Render 3D Mutie**  
   The renderer builds or updates the 3D model based on the current Mutie configuration.
4. **Repeat**  
   The player keeps tweaking parts and colors until they’re happy.

---

## Data & Class Design

### Mutie Class

Each character configuration is encapsulated in a `Mutie` class.

**Responsibilities:**
- Store which body and parts are currently chosen.
- Enforce rules like “this body supports 2 paws” vs. “this one supports 4 paws”.
- Provide a clean description of the Mutie that the renderer can use to build the 3D model.

**Example (conceptual):**

```js
class Mutie {
  constructor(body) {
    this.body = body;           // Body instance
    this.paws = [];             // Array of Paw instances
    this.eyes = [];             // Array of Eye instances
    this.horns = [];            // Array of Horn instances
    this.extraParts = [];       // Future: wings, tails, etc.

    this.colorScheme = null;    // Future: colors/materials
    this.animationState = null; // Future: idle, walk, etc.
  }

  // Called when player picks a new body
  setBody(body) {
    this.body = body;
    this._resetSlotsForBody();
  }

  // Called when player chooses a specific part in the UI
  addPart(partType, part) {
    // Logic to add paws/eyes/horns to the correct arrays
    // respecting the body’s slot limits.
  }

  // Provide a clean description to rendering code
  getConfiguration() {
    return {
      body: this.body,
      paws: this.paws,
      eyes: this.eyes,
      horns: this.horns,
      extraParts: this.extraParts,
      colorScheme: this.colorScheme,
      animationState: this.animationState,
    };
  }

  _resetSlotsForBody() {
    // For example, bird body → 2 paw slots, cat body → 4 paw slots, etc.
  }
}

### Body part class

class Body {
  constructor({ id, name, modelPath, slots }) {
    this.id = id;
    this.name = name;
    this.modelPath = modelPath; // Path to 3D model asset
    this.slots = slots;         // e.g., { paws: 4, eyes: 2, horns: 2 }
  }
}

class Paw {
  constructor({ id, name, modelPath }) {
    this.id = id;
    this.name = name;
    this.modelPath = modelPath;
  }
}


// etc. for paw, Horn, Wing, Tail...

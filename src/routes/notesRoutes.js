import express from "express";
import Note from "../models/notesModels.js";

const router = express.Router();

// Obtener todas las notas
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find();
    res.status(200).json(notes);
  } catch (error) {
    console.error("Error al obtener las notas", error);
    res.status(500).json({ message: "Internal server Error" });
  }
});

// Obtener una nota por ID
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ message: "Nota no encontrada" });

    res.status(200).json(note);
  } catch (error) {
    console.error("Error al obtener por ID", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Crear una nueva nota

router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;
    const note = new Note({ title, description });

    const savedNote = await note.save();

    if (savedNote) {
      res
        .status(201)
        .json({ message: "Nota creada correctamente", note: savedNote });
    }
  } catch (error) {
    console.error("Error al crear la nota", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Eliminar una nota

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deletedNote = await Note.findByIdAndDelete(id);
    if (!deletedNote)
      return res.status(404).json({ message: "Nota no eliminada" });
    res.status(200).json({ message: "Nota eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar la nota", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Editar una nota

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description } = req.body;
    const updateNote = await Note.findByIdAndUpdate(
      id,
      { title, description },
      { new: true }
    );
    if (!updateNote)
      return res.status(404).json({ message: "Nota no actualizada" });
    res
      .status(200)
      .json({ message: "Nota actualizada correctamente", note: updateNote });
  } catch (error) {
    console.error("Error al editar la nota", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

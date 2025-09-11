import mongoose from "mongoose";

const medicalRecordSchema = new mongoose.Schema({},{timestamps:true})

export const edicalRecord = mongoose.model("MedicalRecord",medicalRecordSchema)
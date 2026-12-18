import { Document, model, models, Schema } from "mongoose";

export interface ILecture extends Document {
  title: string;
  course: Schema.Types.ObjectId;
  lessons: Schema.Types.ObjectId[];
  created_at: Date;
  order: number;
  _destroy: boolean;
}

const LectureSchema = new Schema<ILecture>(
  {
    title: {
      type: String,
      require: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
    _destroy: {
      type: Boolean,
      default: false,
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: "Course",
    },
    lessons: [
      {
        type: Schema.Types.ObjectId,
        ref: "Lesson",
      },
    ],
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);
const Lecture = models.Lecture || model<ILecture>("Lecture", LectureSchema);

export default Lecture;

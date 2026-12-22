import { Document, model, models, Schema } from "mongoose";

export interface IHistory extends Document {
  createdAt: Date;
  course: Schema.Types.ObjectId;
  lesson: Schema.Types.ObjectId;
  user: Schema.Types.ObjectId;
}

const HistorySchema = new Schema<IHistory>(
  {
    createdAt: {
      type: Date,
      default: Date.now,
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: "Course",
    },
    lesson: {
      type: Schema.Types.ObjectId,
      ref: "Lesson",
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

const History = models.History || model<IHistory>("History", HistorySchema);

export default History;

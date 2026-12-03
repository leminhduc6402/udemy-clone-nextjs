import { ECourseLevel, ECourseStatus } from "@/types/enum";
import { Document, model, models, Schema } from "mongoose";

export interface ICourse extends Document {
  title: string;
  description: string;
  price: number;
  sale_price: number;
  slug: string;
  status: ECourseStatus;
  created_at: Date;
  author: Schema.Types.ObjectId;
  level: ECourseLevel;
  views: number;
  rating: number[];
  info: {
    requirement: string[];
    benefits: string[];
    qa: {
      question: string;
      answer: string;
    }[];
  };
  lectures: Schema.Types.ObjectId[];
  _destroy: boolean;
}
const CourseSchema = new Schema<ICourse>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    sale_price: {
      type: Number,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: Object.values(ECourseStatus),
      default: ECourseStatus.PENDING,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    level: {
      type: String,
      enum: Object.values(ECourseLevel),
      default: ECourseLevel.BEGINNER,
    },
    views: {
      type: Number,
      default: 0,
    },
    rating: {
      type: [Number],
      default: [5],
    },
    info: {
      requirement: {
        type: [String],
        default: [],
      },
      benefits: {
        type: [String],
        default: [],
      },
      qa: {
        type: [
          {
            question: String,
            answer: String,
          },
        ],
        default: [],
      },
    },
    lectures: {
      type: [Schema.Types.ObjectId],
      ref: "Lecture",
      default: [],
    },
    _destroy: {
      type: Boolean,
      default: false,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);
const Course = models.Course || model<ICourse>("Course", CourseSchema);

export default Course;

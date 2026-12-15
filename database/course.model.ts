import { ECourseLevel, ECourseStatus } from "@/types/enum";
import { Document, model, models, Schema } from "mongoose";

export interface ICourse extends Document {
  title: string;
  description: string;
  image: string;
  intro_url: string;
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
    requirements: string[];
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
      default: "",
    },
    image: {
      type: String,
      default: "",
    },
    intro_url: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      default: 0,
    },
    sale_price: {
      type: Number,
      default: 0,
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
      requirements: {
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

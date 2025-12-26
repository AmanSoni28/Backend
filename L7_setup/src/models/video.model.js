import mongoose, {Schema} from "mongoose"
import mongooseAggregatePaginate from 'mongoose-aggregate-paginate-v2'          //we not give all the video as once gives in small group 

const videoSchema = new Schema(
{
    videoFile: {
        type: String,            //cloudinary url
        required: true
    },
    thumbnail: {
        type: String,            //cloudinary url
        required: true
    },
    title: {
        type: String,            
        required: true
    },           
    description: {
        type: String,            
        required: true
    },               
    duration: {
        type: Number,                      
        required: true
    },    
    views: {
        type: Number,                      
        default: 0
    },    
    isPublished: {
        type: Boolean,                      
        default: true
    },    
    owner: {
        type: Schema.Types.ObjectId,                      
        ref:"User"
    },    
},{timestamps: true})

videoSchema.plugin(mongooseAggregatePaginate)            //plugin 'mongooseAggregatePaginate', now able to write aggregate quiry with pagination



export const Video = mongoose.model("Video", videoSchema)


// <------------------------notes-------------------------->
// 🔹 What is mongoose-aggregate-paginate-v2?
// It’s a Mongoose plugin that helps you divide large query results into pages when you are using aggregation pipelines in MongoDB.
// Think of it like a book: instead of reading all 1000 pages at once, you read 10 pages at a time → that’s pagination.

// 🔹 Why do we use it?
// Because:
// Big data problem → If you have thousands of records, sending them all at once is slow.
// User-friendly → APIs usually return data in small pieces (page 1, page 2, etc.).
// Aggregation queries → Normal pagination plugins don’t work well with advanced MongoDB aggregation (like $match, $group, $sort). This plugin is designed for that.

// 🔹 Example
// Without pagination:
// Query returns 10,000 users → too heavy for client/browser.

// With mongoose-aggregate-paginate-v2:
// Query returns 10 users per page.
// Page 1 → 10 users
// Page 2 → next 10 users
// …and so on.
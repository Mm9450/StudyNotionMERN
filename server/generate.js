// Improved Sample Data Generation Script for StudyNotion
// This version ensures bidirectional relationships:
// - Instructors: User.courses = courses they teach
// - Students: User.courses = courses they are enrolled in (for "My Learning" dashboard)
// - Course.studentsEnroled = enrolled students
// - CourseProgress is created and linked to User.courseProgress
// - All references are properly set

const mongoose = require("mongoose");
require("dotenv").config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// Import models (adjust paths as needed)
const Category = require("./models/Category");
const Course = require("./models/Course");
const CourseProgress = require("./models/CourseProgress"); // Note: model name is "courseProgress"
const Profile = require("./models/Profile");
const RatingAndReview = require("./models/RatingAndReview");
const Section = require("./models/Section");
const SubSection = require("./models/SubSection");
const User = require("./models/User"); // model name is "user"

const bcrypt = require("bcrypt");

async function generateSampleData() {
  try {
    console.log("🧹 Clearing existing data...");

    // Clear existing data (optional - comment out if you want to keep existing data)
    await Category.deleteMany({});
    await Course.deleteMany({});
    await CourseProgress.deleteMany({});
    await Profile.deleteMany({});
    await RatingAndReview.deleteMany({});
    await Section.deleteMany({});
    await SubSection.deleteMany({});
    await User.deleteMany({});

    console.log("📦 Generating sample data...\n");

    // 1. Create Profiles
    console.log("Creating profiles...");
    const profiles = await Profile.insertMany([
      {
        gender: "Male",
        dateOfBirth: "1990-05-15",
        about: "Passionate web developer and educator with 10+ years of experience",
        contactNumber: 9876543210,
      },
      {
        gender: "Female",
        dateOfBirth: "1992-08-22",
        about: "Full-stack developer specializing in MERN stack",
        contactNumber: 9876543211,
      },
      {
        gender: "Male",
        dateOfBirth: "2000-03-10",
        about: "Computer science student eager to learn new technologies",
        contactNumber: 9876543212,
      },
      {
        gender: "Female",
        dateOfBirth: "1999-12-05",
        about: "Aspiring software engineer interested in AI/ML",
        contactNumber: 9876543213,
      },
      {
        gender: "Male",
        dateOfBirth: "1985-07-18",
        about: "Senior instructor with expertise in Python and Data Science",
        contactNumber: 9876543214,
      },
    ]);
    console.log(`✅ Created ${profiles.length} profiles\n`);

    // 2. Create Users
    console.log("Creating users...");
    const hashedPassword = await bcrypt.hash("Password123", 10);

    const users = await User.insertMany([
      {
        firstName: "John",
        lastName: "Doe",
        email: "john.instructor@studynotion.com",
        password: hashedPassword,
        accountType: "Instructor",
        additionalDetails: profiles[0]._id,
        image: "https://api.dicebear.com/7.x/initials/svg?seed=JD",
        active: true,
        approved: true,
      },
      {
        firstName: "Jane",
        lastName: "Smith",
        email: "jane.instructor@studynotion.com",
        password: hashedPassword,
        accountType: "Instructor",
        additionalDetails: profiles[1]._id,
        image: "https://api.dicebear.com/7.x/initials/svg?seed=JS",
        active: true,
        approved: true,
      },
      {
        firstName: "Mike",
        lastName: "Student",
        email: "mike.student@studynotion.com",
        password: hashedPassword,
        accountType: "Student",
        additionalDetails: profiles[2]._id,
        image: "https://api.dicebear.com/7.x/initials/svg?seed=MS",
        active: true,
        approved: true,
      },
      {
        firstName: "Sarah",
        lastName: "Johnson",
        email: "sarah.student@studynotion.com",
        password: hashedPassword,
        accountType: "Student",
        additionalDetails: profiles[3]._id,
        image: "https://api.dicebear.com/7.x/initials/svg?seed=SJ",
        active: true,
        approved: true,
      },
      {
        firstName: "Admin",
        lastName: "User",
        email: "admin@studynotion.com",
        password: hashedPassword,
        accountType: "Admin",
        additionalDetails: profiles[4]._id,
        image: "https://api.dicebear.com/7.x/initials/svg?seed=AU",
        active: true,
        approved: true,
      },
    ]);
    console.log(`✅ Created ${users.length} users\n`);

    // 3. Create Categories
    console.log("Creating categories...");
    const categories = await Category.insertMany([
      {
        name: "Web Development",
        description: "Learn web development from basics to advanced concepts including HTML, CSS, JavaScript, and modern frameworks",
      },
      {
        name: "Mobile Development",
        description: "Master mobile app development for iOS and Android platforms",
      },
      {
        name: "Data Science",
        description: "Explore data analysis, machine learning, and artificial intelligence",
      },
      {
        name: "DevOps",
        description: "Learn about continuous integration, deployment, and cloud technologies",
      },
    ]);
    console.log(`✅ Created ${categories.length} categories\n`);

    // 4. Create SubSections (Video Lectures)
    console.log("Creating subsections...");
    const subSections = await SubSection.insertMany([
      // React Course
      { title: "Introduction to React", timeDuration: "15:30", description: "Understanding React basics and why we use it", videoUrl: "https://www.youtube.com/watch?v=sample1" },
      { title: "JSX and Components", timeDuration: "20:45", description: "Learn about JSX syntax and creating components", videoUrl: "https://www.youtube.com/watch?v=sample2" },
      { title: "State and Props", timeDuration: "25:15", description: "Managing component state and passing props", videoUrl: "https://www.youtube.com/watch?v=sample3" },
      { title: "React Hooks", timeDuration: "30:00", description: "Deep dive into useState, useEffect, and custom hooks", videoUrl: "https://www.youtube.com/watch?v=sample4" },

      // Python Course
      { title: "Python Basics", timeDuration: "18:20", description: "Variables, data types, and basic operations", videoUrl: "https://www.youtube.com/watch?v=sample5" },
      { title: "Control Flow", timeDuration: "22:10", description: "If statements, loops, and functions", videoUrl: "https://www.youtube.com/watch?v=sample6" },
      { title: "Object-Oriented Programming", timeDuration: "28:45", description: "Classes, objects, and inheritance in Python", videoUrl: "https://www.youtube.com/watch?v=sample7" },

      // Node.js Course
      { title: "Introduction to Node.js", timeDuration: "16:30", description: "What is Node.js and why use it", videoUrl: "https://www.youtube.com/watch?v=sample8" },
      { title: "Express.js Fundamentals", timeDuration: "24:20", description: "Building REST APIs with Express", videoUrl: "https://www.youtube.com/watch?v=sample9" },
      { title: "Database Integration", timeDuration: "26:50", description: "Connecting to MongoDB and performing CRUD operations", videoUrl: "https://www.youtube.com/watch?v=sample10" },
    ]);
    console.log(`✅ Created ${subSections.length} subsections\n`);

    // 5. Create Sections
    console.log("Creating sections...");
    const sections = await Section.insertMany([
      // React
      { sectionName: "Getting Started with React", subSection: [subSections[0]._id, subSections[1]._id] },
      { sectionName: "Advanced React Concepts", subSection: [subSections[2]._id, subSections[3]._id] },

      // Python
      { sectionName: "Python Fundamentals", subSection: [subSections[4]._id, subSections[5]._id] },
      { sectionName: "Advanced Python", subSection: [subSections[6]._id] },

      // Node.js
      { sectionName: "Node.js Basics", subSection: [subSections[7]._id] },
      { sectionName: "Building APIs", subSection: [subSections[8]._id, subSections[9]._id] },
    ]);
    console.log(`✅ Created ${sections.length} sections\n`);

    // 6. Create Courses
    console.log("Creating courses...");
    const courses = await Course.insertMany([
      {
        courseName: "Complete React Developer Course",
        courseDescription: "Master React.js by building real-world projects.",
        instructor: users[0]._id,
        whatYouWillLearn: "Build modern web applications using React...",
        courseContent: [sections[0]._id, sections[1]._id],
        price: 2999,
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500",
        tag: ["React", "JavaScript", "Frontend"],
        category: categories[0]._id,
        studentsEnroled: [], // Will be updated below
        instructions: ["Basic JS knowledge", "Node.js installed"],
        status: "Published",
      },
      {
        courseName: "Python for Beginners",
        courseDescription: "Learn Python from scratch.",
        instructor: users[1]._id,
        whatYouWillLearn: "Understand Python syntax...",
        courseContent: [sections[2]._id, sections[3]._id],
        price: 1999,
        thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500",
        tag: ["Python", "Programming"],
        category: categories[2]._id,
        studentsEnroled: [],
        instructions: ["No experience required"],
        status: "Published",
      },
      {
        courseName: "Node.js Backend Development",
        courseDescription: "Build scalable backend apps.",
        instructor: users[0]._id,
        whatYouWillLearn: "Create RESTful APIs...",
        courseContent: [sections[4]._id, sections[5]._id],
        price: 3499,
        thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=500",
        tag: ["Node.js", "Express", "MongoDB"],
        category: categories[0]._id,
        studentsEnroled: [],
        instructions: ["JS fundamentals"],
        status: "Published",
      },
      {
        courseName: "Full Stack MERN Development",
        courseDescription: "Become a full-stack MERN developer.",
        instructor: users[1]._id,
        whatYouWillLearn: "Build complete web apps...",
        courseContent: [],
        price: 4999,
        thumbnail: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=500",
        tag: ["MERN", "Full Stack"],
        category: categories[0]._id,
        studentsEnroled: [],
        instructions: ["Strong JS knowledge"],
        status: "Draft",
      },
    ]);
    console.log(`✅ Created ${courses.length} courses\n`);

    // 7. Update Courses with studentsEnroled
    console.log("Updating courses with enrolled students...");
    await Course.findByIdAndUpdate(courses[0]._id, {
      $push: { studentsEnroled: { $each: [users[2]._id, users[3]._id] } } // Mike & Sarah in React
    });
    await Course.findByIdAndUpdate(courses[1]._id, {
      $push: { studentsEnroled: users[2]._id } // Mike in Python
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      $push: { studentsEnroled: users[3]._id } // Sarah in Node.js
    });
    console.log("✅ Updated courses with students\n");

    // 8. Update Categories with courses
    console.log("Updating categories with courses...");
    await Category.findByIdAndUpdate(categories[0]._id, {
      $push: { courses: { $each: [courses[0]._id, courses[2]._id, courses[3]._id] } }
    });
    await Category.findByIdAndUpdate(categories[2]._id, {
      $push: { courses: courses[1]._id }
    });
    console.log("✅ Updated categories\n");

    // 9. Update Instructors' User.courses (courses they teach)
    console.log("Updating instructors with their courses...");
    await User.findByIdAndUpdate(users[0]._id, { // John
      $push: { courses: { $each: [courses[0]._id, courses[2]._id] } }
    });
    await User.findByIdAndUpdate(users[1]._id, { // Jane
      $push: { courses: { $each: [courses[1]._id, courses[3]._id] } }
    });
    console.log("✅ Updated instructors\n");

    // 10. Update Students' User.courses (courses they are enrolled in)
    console.log("Updating students with enrolled courses...");
    await User.findByIdAndUpdate(users[2]._id, { // Mike
      $push: { courses: { $each: [courses[0]._id, courses[1]._id] } }
    });
    await User.findByIdAndUpdate(users[3]._id, { // Sarah
      $push: { courses: { $each: [courses[0]._id, courses[2]._id] } }
    });
    console.log("✅ Updated students\n");

    // 11. Create Ratings and Reviews
    console.log("Creating ratings and reviews...");
    const ratings = await RatingAndReview.insertMany([
      {
        user: users[2]._id,
        rating: 5,
        review: "Excellent course!",
        course: courses[0]._id,
      },
      {
        user: users[3]._id,
        rating: 4,
        review: "Great content!",
        course: courses[0]._id,
      },
      {
        user: users[2]._id,
        rating: 5,
        review: "Perfect for beginners!",
        course: courses[1]._id,
      },
      {
        user: users[3]._id,
        rating: 5,
        review: "Game-changer!",
        course: courses[2]._id,
      },
    ]);
    console.log(`✅ Created ${ratings.length} ratings\n`);

    // 12. Update Courses with ratings
    console.log("Updating courses with ratings...");
    await Course.findByIdAndUpdate(courses[0]._id, {
      $push: { ratingAndReviews: { $each: [ratings[0]._id, ratings[1]._id] } }
    });
    await Course.findByIdAndUpdate(courses[1]._id, {
      $push: { ratingAndReviews: ratings[2]._id }
    });
    await Course.findByIdAndUpdate(courses[2]._id, {
      $push: { ratingAndReviews: ratings[3]._id }
    });
    console.log("✅ Updated courses with ratings\n");

    // 13. Create Course Progress
    console.log("Creating course progress...");
    const courseProgress = await CourseProgress.insertMany([
      {
        courseID: courses[0]._id,
        userId: users[2]._id,
        completedVideos: [subSections[0]._id, subSections[1]._id],
      },
      {
        courseID: courses[0]._id,
        userId: users[3]._id,
        completedVideos: [subSections[0]._id],
      },
      {
        courseID: courses[1]._id,
        userId: users[2]._id,
        completedVideos: [subSections[4]._id, subSections[5]._id, subSections[6]._id],
      },
      {
        courseID: courses[2]._id,
        userId: users[3]._id,
        completedVideos: [subSections[7]._id, subSections[8]._id],
      },
    ]);
    console.log(`✅ Created ${courseProgress.length} progress records\n`);

    // 14. Update Users with courseProgress
    console.log("Updating users with course progress...");
    await User.findByIdAndUpdate(users[2]._id, {
      $push: { courseProgress: { $each: [courseProgress[0]._id, courseProgress[2]._id] } }
    });
    await User.findByIdAndUpdate(users[3]._id, {
      $push: { courseProgress: { $each: [courseProgress[1]._id, courseProgress[3]._id] } }
    });
    console.log("✅ Updated users with progress\n");

    console.log("🎉 Sample data generation completed successfully!\n");
    console.log("📊 Summary:");
    console.log(`   - Profiles: ${profiles.length}`);
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Categories: ${categories.length}`);
    console.log(`   - Courses: ${courses.length}`);
    console.log(`   - Sections: ${sections.length}`);
    console.log(`   - SubSections: ${subSections.length}`);
    console.log(`   - Ratings: ${ratings.length}`);
    console.log(`   - Course Progress: ${courseProgress.length}`);
    console.log("\n✅ Bidirectional relationships are now complete!");
    console.log("\n📧 Sample Credentials:");
    console.log("   Instructor: john.instructor@studynotion.com");
    console.log("   Student: mike.student@studynotion.com / sarah.student@studynotion.com");
    console.log("   Password: Password123");

  } catch (error) {
    console.error("❌ Error generating sample data:", error);
  } finally {
    await mongoose.connection.close();
    console.log("\n🔌 Database connection closed");
  }
}

// Run the script
generateSampleData();

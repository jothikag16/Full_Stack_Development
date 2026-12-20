const courses = [
  { id: 1, title: 'React Basics', category: 'Frontend', price: 49, enrolled: true },
  { id: 2, title: 'Node.js APIs', category: 'Backend', price: 59, enrolled: false },
  { id: 3, title: 'Modern JavaScript', category: 'Frontend', price: 39, enrolled: true },
  { id: 4, title: 'MongoDB Essentials', category: 'Database', price: 45, enrolled: true }
];

// 1. filter(): Get only enrolled courses
const enrolledCourses = courses.filter(({ enrolled }) => enrolled);

// 2. map(): Format titles and prices using Object Destructuring & Template Literals
const courseSummaries = enrolledCourses.map(({ title, price }) => `${title} ($${price})`);

// 3. reduce(): Calculate total cost of enrolled courses
const totalCost = enrolledCourses.reduce((total, { price }) => total + price, 0);

// 4. Array Destructuring: Grab the top two enrolled courses
const [firstCourse, secondCourse] = enrolledCourses;
console.log(`Top picks: ${firstCourse.title} & ${secondCourse.title}`);

use("school");
db.students.drop();
db.students.insertMany([
{student_id:1,name:"Alex Cruz",age:19,course:"BSIT",year:1,grade:88,subjects:["Programming","Math"]},
{student_id:2,name:"Bea Santos",age:20,course:"BSCS",year:2,grade:92,subjects:["Database","Math"]},
{student_id:3,name:"Carlo Reyes",age:21,course:"BSIT",year:3,grade:85,subjects:["Networking"]},
{student_id:4,name:"Dina Garcia",age:19,course:"BSIS",year:1,grade:90,subjects:["Programming"]},
{student_id:5,name:"Ethan Lim",age:22,course:"BSIT",year:4,grade:78,subjects:["Database"]},
{student_id:6,name:"Faith Lopez",age:20,course:"BSCS",year:2,grade:95,subjects:["Programming","Database"]},
{student_id:7,name:"Gio Mendoza",age:18,course:"BSIS",year:1,grade:81,subjects:["Math"]},
{student_id:8,name:"Hana Flores",age:21,course:"BSIT",year:3,grade:87,subjects:["Networking","Database"]},
{student_id:9,name:"Ivan Torres",age:20,course:"BSCS",year:2,grade:89,subjects:["Programming"]},
{student_id:10,name:"Jade Ramos",age:22,course:"BSIT",year:4,grade:93,subjects:["Math","Database"]}]);
db.students.find(); db.students.find({course:"BSIT"}); db.students.find({age:{$gt:19}});
db.students.find({course:{$in:["BSIT","BSCS"]}});
db.students.find({$or:[{year:1},{grade:{$gte:90}}]});
db.students.find({$and:[{course:"BSIT"},{grade:{$gte:85}}]});
db.students.find({name:{$regex:"^A",$options:"i"}});
db.students.find({}, {_id:0,name:1,course:1,grade:1}); db.students.find().sort({grade:-1}).limit(5);
db.students.updateOne({student_id:1},{$set:{grade:91}});
db.students.updateOne({student_id:2},{$push:{subjects:"Web Development"}});
db.students.updateMany({course:"BSIT"},{$inc:{year:0}});
db.students.deleteOne({student_id:10}); db.students.deleteMany({grade:{$lt:80}});
db.students.aggregate([{$group:{_id:"$course",averageGrade:{$avg:"$grade"},totalStudents:{$sum:1}}},{$sort:{averageGrade:-1}}]);
db.students.createIndex({student_id:1}); db.students.getIndexes();
db.students.find({student_id:3}).explain("executionStats");

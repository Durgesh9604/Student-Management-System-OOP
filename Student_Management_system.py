class Student:

    def __init__(self, name, roll_no, branch, marks):
        self.name = name
        self.roll_no = roll_no
        self.branch = branch
        self.marks = marks

    def show_info(self):
        print("Name :", self.name)
        print("Roll No :", self.roll_no)
        print("Branch :", self.branch)
        print("Marks :", self.marks)


students = []


def add_student():
    n = int(input("How many students do you want to add? : "))

    for i in range(n):
        found = 0
        print(f"\nEnter the details of student {i + 1}")
        
        name = input("Enter the name : ")
        roll_no = int(input("Enter the Roll number : "))
        for student in students:
            if student.roll_no == roll_no:
                print("This record Exist already !")
                found = 1
                break
        if found :
            continue
        branch = input("Enter the branch : ")
        marks = float(input("Enter the marks : "))
        
        student = Student(name, roll_no, branch, marks)
        students.append(student)
        print("Student added successfully!")

def show_students():
    print("\n------ STUDENT INFORMATION ------")

    if len(students) == 0:
        print("No students found.")
        return

    for student in students:
        student.show_info()
        print("---------------------------")
        

def search_student():
    search_roll = int(input("Enter the roll number to search : "))

    found = False

    for student in students:
        if student.roll_no == search_roll:
            print("Student found")
            student.show_info()
            found = True
            break

    if not found:
        print("Student record not found!")

def update_student():
    search_roll = int(input("Enter the roll number to Update : "))
    found = 0
    for student in students:
        if student.roll_no == search_roll:
            print("Student Found !")
            # updating
            student.name = input("Enter the new name :")
            student.branch = input("Enter the new branch :")
            student.marks = float(input("Enter the updated marks :"))
            print("----UPDATED INFORMATION-----")
            student.show_info()
            found = 1
            break
    if not found:
        print("Student record not found!")

def delete_student():
    search_roll = int(input("Enter the roll number to delete : "))
    found = 0
    for student in students:
        if student.roll_no == search_roll:
            print("Student Found !")
            students.remove(student)
            print("Deleted the record !")
            found = 1
            break
    if not found:
        print("Student record not found!") 
            
def menu():
    while True:

        user_input = input("""
Choose what you want to perform......

1. Add Student
2. Show Student
3. Search Student
4. Update Student
5. Delete Student
6. Exit

Enter your choice : """)

        if user_input == '1':
            add_student()

        elif user_input == '2':
            show_students()

        elif user_input == '3':
            search_student()
            
        elif user_input == '4':
            update_student()
            
        elif user_input == '5':
            delete_student()
            
        elif user_input == '6':
            print("Thank You!")
            break

        else:
            print("Invalid choice!")


menu()
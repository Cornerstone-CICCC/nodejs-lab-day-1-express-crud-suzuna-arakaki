import { Router, Request, Response } from "express";
import { Employee } from "../types/employee.types";
import { v4 as uuidv4 } from "uuid";

// In-memory
let employees: Employee[] = [
  {
    id: uuidv4(),
    firstname: "Suzuna",
    lastname: "Arakaki",
    age: 25,
    isMarried: false,
  },
];

const employeeRouter = Router();

// GET search employees by firstname

// GET all employees
employeeRouter.get("/employee", (req: Request, res: Response) => {
  res.status(200).json(employees);
});

// GET employee by id
employeeRouter.get("");

// POST add employee
employeeRouter.post(
  "/employee",
  (req: Request<{}, {}, Omit<Employee, "id">>, res: Response) => {
    const newEmployee: Employee = {
      id: uuidv4(),
      firstname,
      lastname,
      age,
      isMarried,
    };
    employees = [...employees, newEmployee];
    res.status(201).json(newEmployee);
  },
);

// PUT update

// DELETE by id

export default employeeRouter;

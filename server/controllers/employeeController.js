
import Employee from '../models/employeeModel.js';

// Get all employees
export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });

    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add employee
export const addEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);

    res.status(201).json({
      message: 'Employee added successfully!',
      employee
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: 'Employee email already exists.'
      });
    }

    res.status(400).json({ message: error.message });
  }
};

// Update employee
export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found.'
      });
    }

    res.status(200).json({
      message: 'Employee updated successfully!',
      employee
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete employee
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found.'
      });
    }

    res.status(200).json({
      message: 'Employee deleted successfully!'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

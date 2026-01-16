import styles from "../../Styles/Addmodal.module.css";
import { getCompanyById, updateCompanyById } from "../../Api/Api_Methods.jsx";
import  ShowToast from "../Reuseable_Components/ShowToast.jsx";
import { useReducer, useState } from "react";
const emptyData = {
  name: "",
  email: "",
  role: "",
  department: "",
  status: "",
  salary: "",
  joiningDate: "",
  experience: "",
};

// we want to creat this in outside
const reducer = (data, action) => {
  // console.log("reducer called",data,action);
  // console.log("action",action);
  return { ...data, [action.type]: action.val };
};
function Addmodal({ show, onClose }) {
  if (!show) return null;

  const [data, dispatch] = useReducer(reducer, emptyData);

  console.log("datas", data);

 const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });



  // submetion btn

  const handleAddEmployee = async () => {

   if (
    !data.name ||
    !data.email ||
    !data.role ||
    !data.department ||
    !data.status ||
    !data.salary ||
    !data.joiningDate ||
    !data.experience
  ) {
    setSnackbar({
      open: true,
      message: "All fields are required!",
      severity: "error",
    });
    return;
  }

    try {
      // 1️⃣ get logged-in company id
      const companyId = localStorage.getItem("userId");
      if (!companyId) return;

      // 2️⃣ fetch company
      const res = await getCompanyById(companyId);
      const company = res.data;

      // 3️⃣ prepare new employee
      const newEmployee = {
        id: Date.now(), // unique id
        ...data,
        createdAt: new Date().toISOString(),
      };

      // 4️⃣ merge employees
      const updatedEmployees = [...(company.employees || []), newEmployee];

      // 5️⃣ update company
      await updateCompanyById(companyId, {
        ...company,
        employees: updatedEmployees,
      });

      setSnackbar({
      open: true,
      message: "Employee added successfully",
      severity: "success",
    });

    setTimeout(() => {
      onClose();
    }, 800);
    
    }
     catch (error) {
      console.error("Error adding employee", error);
          setSnackbar({
      open: true,
      message: "Failed to add employee",
      severity: "error",
    });

    }
  };

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h3>Add New Employee</h3>
        </div>

        <div className={styles.body}>
          <form className={styles.formGrid}>
            <div className={styles.field}>
              <label>Name</label>
              <input
                type="text"
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "name" })
                }
                placeholder="Employee name"
              />
            </div>

            <div className={styles.field}>
              <label>Email</label>
              <input
                type="email"
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "email" })
                }
                placeholder="Email address"
              />
            </div>

            <div className={styles.field}>
              <label>Role</label>
              <input
                type="text"
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "role" })
                }
                placeholder="Role"
              />
            </div>

            <div className={styles.field}>
              <label>Department</label>
              <input
                type="text"
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "department" })
                }
                placeholder="Department"
              />
            </div>

            <div className={styles.field}>
              <label>Status</label>
              <select
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "status" })
                }
              >
                <option value="">Select status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div className={styles.field}>
              <label>Annual Salary (LPA)</label>
              <input
                type="number"
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "salary" })
                }
                placeholder="e.g. 6.5"
              />
            </div>
            <div className={styles.field}>
              <label>Experience</label>
              <input
                type="text"
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "experience" })
                }
                placeholder="Experience"
              />
            </div>
            <div className={styles.field}>
              <label>Joining Date</label>
              <input
                type="date"
                onChange={(e) =>
                  dispatch({ val: e.target.value, type: "joiningDate" })
                }
              />
            </div>
          </form>
        </div>

        <div className={styles.footer}>
          {/* <button className={styles.primary}>Add Employee</button> */}
          <button
            type="button"
            className={styles.primary}
            onClick={handleAddEmployee}
          >
            Add Employee
          </button>

          <button className={styles.secondary} onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
      <ShowToast
              open={snackbar.open}
              message={snackbar.message}
              severity={snackbar.severity}
              onClose={() => setSnackbar({ ...snackbar, open: false })}
            />
    </div>
  );
}

export default Addmodal;

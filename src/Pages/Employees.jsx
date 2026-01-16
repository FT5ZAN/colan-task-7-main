import styles from "../Styles/Employees.module.css";
import { IoIosAddCircle } from "react-icons/io";
import { useState } from "react";
import Addmodal from "../Components/Employ.com/Addmodal.jsx";
function Employees() {

 const [showModal, setShowModal] = useState(false);


  return (
    <>
      <div className={styles.employees}>
        <div className={styles.Efit}>
          <div className={styles.Addemp}>
            <button className={styles.AddempBtn}   onClick={() => setShowModal(true)}>
              {" "}
              <IoIosAddCircle />
              Add New Employee{" "}
            </button>
          </div>
        </div>
      </div>
       <Addmodal
        show={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}

export default Employees;

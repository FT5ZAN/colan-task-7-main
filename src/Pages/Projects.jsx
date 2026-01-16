import styles from '../Styles/Projects.module.css';
import { IoIosAddCircle } from "react-icons/io";
function Projects() {
    return (
      <>
              <div className={styles.Projects}>
              <div className={styles.Pfit}>
               <div className={styles.Addemp}>
                          <button className={styles.AddempBtn}>
                            {" "}
                            <IoIosAddCircle />
                            Add New Project{" "}
                          </button>
                        </div>
              </div>
             </div>
              </>
    );
}

export default Projects;
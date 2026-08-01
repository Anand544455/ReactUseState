import styles from './Button.module.css';

const Sort = ({ onSort }) => {
    return (
        <button className={styles.button} onClick={onSort}>
            Sort by price
        </button>
    )
}

export default Sort;
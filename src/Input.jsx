import './input.css'

export function InputGroups(props){
    return (
        <div className='form-control'>{props.children}</div>
    )
}
export function Input({ name, ...props }) {
  return (
    <>
        <label>
          {name[0].toUpperCase() + name.slice(1)}:
          <input {...props} name={name} />
        </label>

    </>
  );
}

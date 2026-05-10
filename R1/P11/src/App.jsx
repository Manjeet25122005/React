import { Form, useForm } from "react-hook-form"

import './App.css'

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: {errors, isSubmitting},
  }= useForm();
 async function onSubmit(data){
    await new Promise((resolve) => setTimeout(resolve, 5000));
    console.log("submitting the Form", data);
  }

  return (
   <form onSubmit={handleSubmit(onSubmit)} >
    <div>
      <label > First Name</label>
      <input className={errors.firstName ? 'input-error' : "" }
      {...register('firstName',
        { 
          required: true, 
          maxLength: {value:7, message:'Max len atmost 7'},
          minLength:{value:3, message:'min len atleast 3'},
          })} />
          {errors.firstName && <p className="error-msg" > {errors.firstName.message} </p>}
    </div>
    <div>
      <label > Middle Name</label>
      <input {...register('midName')} />
    </div><div>
      <label > Last Name</label>
      <input {...register('lastName')} />
    </div>
    <br />
    <input type="submit" disabled={isSubmitting} value={isSubmitting ? "Submitting" : "Submit"} />
   </form>
  )
}

export default App

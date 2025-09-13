import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2),
  state: z.string().min(2),
  contact: z.string().regex(/^[0-9]+$/, "Only numbers allowed"),
  email_id: z.string().email("Invalid email"),
  image: z.string().url("Enter valid image URL"),
});

export default function AddSchool() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    try {
    //   await axios.post("/api/addSchool", data);
      await axios.post("http://localhost:5000/api/addSchool", data);
      alert("School added successfully!");
      reset();
    } catch (error) {
      console.error(error);
      alert("Error adding school");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Add School</h1>

        <input {...register("name")} placeholder="School Name" className="input" />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}

        <input {...register("address")} placeholder="Address" className="input" />
        {errors.address && <p className="text-red-500">{errors.address.message}</p>}

        <input {...register("city")} placeholder="City" className="input" />
        <input {...register("state")} placeholder="State" className="input" />
        <input {...register("contact")} placeholder="Contact" className="input" />
        <input {...register("email_id")} placeholder="Email" className="input" />
        <input {...register("image")} placeholder="Image URL" className="input" />

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded-xl">
          Submit
        </button>
      </form>
    </div>
  );
}

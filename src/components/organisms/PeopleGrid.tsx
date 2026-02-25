
import { PeopleCard } from "../molecules/PeopleCard";

const people = [
  { name: "Ethan Lee", role: "IT Specialist", image: "/avatars/ethan.png" },
  { name: "Emily Baker", role: "Marketing Manager", image: "/avatars/emily.png" },
  { name: "Micheal Shaun", role: "Sales Director", image: "/avatars/micheal.png" },
  { name: "Liam Carter", role: "Product Designer", image: "/avatars/liam.png" },
  { name: "Grace Kim", role: "Customer Lead", image: "/avatars/grace.png" },
  { name: "Noah Williams", role: "Finance Head", image: "/avatars/noah.png" },
  {
    name: "Isabella Rossi",
    role: "Operations Manager",
    image: "/avatars/isabella.png",
  },
  { name: "Ava Thompson", role: "HR Executive", image: "/avatars/ava.png" },
];

export const PeopleGrid = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
      {people.map((person, i) => (
        <PeopleCard key={i} {...person} />
      ))}
    </div>
  );
};
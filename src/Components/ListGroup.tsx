interface User{
    name:string;
    age:number;
    address:string;

}

interface Props{
    user:User;
}
const ListGroup = ({user}: Props) => {
  return (
    <>
      <div>
        <h1>{user.name}</h1>
          <h1>{user.age}</h1>
          <h1>{user.address}</h1>
      </div>
    </>
  );
};

export default ListGroup;
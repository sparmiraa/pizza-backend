import type { FC } from "react";
import LoginForm from "./components/LoginForm";
import React from "react";
import { Context } from "./main";
import { observer } from "mobx-react-lite";
import type { IUser } from "./models/response/IUser";
import UserService from "./services/UserService";

const App: FC = () => {
  const { store } = React.useContext(Context);
  const [users, setUsers] = React.useState<IUser[]>([]);

  React.useEffect(() => {
    if (localStorage.getItem("token")) {
      store.checkAuth();
    }
  }, []);

  async function getUser() {
    try {
      const response = await UserService.fetchUsers();
      setUsers(response.data);
    } catch (e) {
      console.log(e);
    }
  }

  if (store.isLoading) {
    return <div>Loading</div>;
  }

  if (!store.isAuth) {
    return (
      <>
        <h1>АВТОРИЗУЙТЕСЬ</h1>
        <LoginForm />
        <button onClick={getUser}>Получить список пользователей</button>
      </>
    );
  }

  return (
    <>
      <h1>{`Пользователь авторизован ${store.user.email}`}</h1>
      <h1>{store.user.isActivated ? 'Аккаунт подтвержден' : 'Подтвердите аккаунт!'}</h1>
      <button onClick={() => store.logout()}>logout</button>
      <div>
        <button onClick={getUser}>Получить список пользователей</button>
      </div>
      {users.map((user) => (
        <div key={user.email}>{user.email}</div>
      ))}
    </>
  );
};

export default observer(App);

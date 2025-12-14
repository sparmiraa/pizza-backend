import React, {type FC} from "react";
import {Context} from "../main";
import {observer} from "mobx-react-lite";

const LoginForm: FC = () => {
    const [name, setName] = React.useState<string>("");
    const [email, setEmail] = React.useState<string>("");
    const [password, setPassword] = React.useState<string>("");
    const {store} = React.useContext(Context);

    return (
        <div>
            <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Name"
            />
            <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="text"
                placeholder="Email"
            />
            <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="text"
                placeholder="Password"
            />
            <button onClick={() => store.login(email, password)}>Login</button>
            <button onClick={() => store.registration(name, email, password)}>Register</button>
        </div>
    );
};

export default observer(LoginForm);

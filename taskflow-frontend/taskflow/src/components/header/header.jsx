import "./header.css";


export default function Header() {
    
    return(
        <div className="center">
            <div className="container" >
                <div className="container">
                    <img src="react.svg" alt="logo" width={50} height={50} />
                    <div>
                        <h1>TaskFlow</h1>
                        <div>
                            <code>LE gestionnaire de tâches... Tout simplement.</code>
                        </div>
                    </div>
                </div>
                <code>v.1.0</code>
            </div>
        </div>

    );
}
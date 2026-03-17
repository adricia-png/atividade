import Avatar from "../components/Avatar";

function Home() {
  return (
    <div>
      <h1>Meus Avatares</h1>

      <Avatar
        imagemDaPessoa="https://i.pravatar.cc/150?img=1"
        nomeDoUsuario="Ana"
      />

      <Avatar
        imagemDaPessoa="https://i.pravatar.cc/150?img=2"
        nomeDoUsuario="Lucas"
      />

      <Avatar
        imagemDaPessoa="https://i.pravatar.cc/150?img=3"
        nomeDoUsuario="Julia"
      />
    </div>
  );
}

export default Home;
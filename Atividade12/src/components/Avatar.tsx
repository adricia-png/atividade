type Props = {
  imagemDaPessoa: string;
  nomeDoUsuario: string;
};

function Avatar({ imagemDaPessoa, nomeDoUsuario }: Props) {
  return (
    <div style={{ textAlign: "center", margin: "10px" }}>
      <img
        src={imagemDaPessoa}
        alt={nomeDoUsuario}
        className="rounded-circle"
        width="120"
      />
      <h4>{nomeDoUsuario}</h4>
    </div>
  );
}

export default Avatar;
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function Contact() {
  return (
    <div>
      <Header />
      <main>
        <h2>Contactez-moi</h2>
        <form>
          <label>
            Nom :
            <input type="text" name="name" required />
          </label>
          <label>
            Email :
            <input type="email" name="email" required />
          </label>
          <label>
            Message :<textarea name="message" rows={5} required></textarea>
          </label>
          <button type="submit">Envoyer</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}

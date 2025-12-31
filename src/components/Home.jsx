import { faqData } from "../data/data";
import Accordian from "./accordian";
import "../assets/css/accordian.scss";

const Home = () => {
  return (
    <div className="home">
      <h1 className="heading"> {faqData.heading} </h1>
      <Accordian
        id={faqData.faq1id}
        title={faqData.faq1title}
        description={faqData.faq1content}
      />
      <Accordian
        id={faqData.faq2id}
        title={faqData.faq2title}
        description={faqData.faq2content}
      />
      <Accordian
        id={faqData.faq3id}
        title={faqData.faq3title}
        description={faqData.faq3content}
      />
      <Accordian
        id={faqData.faq4id}
        title={faqData.faq4title}
        description={faqData.faq4content}
      />
      <Accordian
        id={faqData.faq5id}
        title={faqData.faq5title}
        description={faqData.faq5content}
      />
    </div>
  );
};

export default Home;

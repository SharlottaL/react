import './Article.css';
import Card from '../card/Card.js';
import male from '../icons/male.png';
import female from '../icons/female.png';

function Article(props)
{
  let {db} = props;
return(
  <div className='app'>
    {
      Object.keys(db).map(
        elem =>
        {
        return (
         <Card key = {elem} elem = {db[elem]}/>
          )
        }
      )
    }
    </div>
)
    // return (
    //     <article>
    //       <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //       </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>Shift + Alt + Down - Duplicate Line</p>
    //       <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //       </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>Shift + Alt + Down - Duplicate Line</p>
    //       <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //       </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>Shift + Alt + Down - Duplicate Line</p>
    //       <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //       </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>Shift + Alt + Down - Duplicate Line</p>
    //       <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //       </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit.
    //         Ipsum earum officia labore natus inventore velit explicabo vel eum quis repellendus hic fugit,
    //         quae ea, ut pariatur odit quas odio ipsam!
    //        </p>
    //        <p>Shift + Alt + Down - Duplicate Line</p>
    //   </article>
    //      )
}
export default Article;
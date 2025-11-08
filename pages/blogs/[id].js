import Head from 'next/head'
import { useRouter } from 'next/router'
import { datablog } from '../../assets/data/dummydata'
import { Title, TitleSm } from '../../components/common/Title'
import Banner from '../../components/Banner'

//Générer les chemins statiques pour les 4 blogs
export async function getStaticPaths() {
  // Créer un chemin pour chaque blog dans datablog
  const paths = datablog.map((post) => ({
    params: { id: post.id.toString() }
  }))

  return {
    paths,
    fallback: false
  }
}

//Récupérer les données du blog selon l'ID
export async function getStaticProps({ params }) {
  // Trouver le blog correspondant à l'ID
  const post = datablog.find((post) => post.id === parseInt(params.id))

  //Si le blog n'existe pas, retourner une erreur 404
  if (!post) {
    return {
      notFound: true
    }
  }

  return {
    props: {
      post
    }
  }
}

//Recevoir post depuis les props au lieu de router
const BlogPost = ({ post }) => {
  const router = useRouter()

  // Protection au cas où post est undefined
  if (!post) {
    return <div>Blog non trouvé</div>
  }

  return (
    <>
      <Head>
        <title>{post.title}</title>
      </Head>
      <section className='post-details bg-top'>
        <div className='container'>
          <div className='heading-title'>
            <TitleSm title="Notre blog"/>
            <br/>
            <Title title={post.title} className='title-bg'/>
            <div className='img py'>
              <img src={post.cover} alt='cover' width="100%" height="100%"/>
            </div>
            <div className='desc'>
              <TitleSm title={post.date}/>
              <p className='desc-p'>{post.content1}</p>
              <TitleSm title={post.titre}/>
              <p className='desc-p'>{post.content2}</p>
              <p className='desc-p'>{post.content3}</p>
              <p className='desc-p'>{post.content4}</p>
              <p className='desc-p'>{post.content0}</p>
              <p className='desc-p'>{post.content01}</p>
            </div>
          </div>
          <Banner/>
          <div className='heading-title'>
            <div className='desc'>
              <TitleSm title={post.titre2}/>
              <p className='desc-p'>{post.content5}</p>
              <p className='desc-p'>{post.content6}</p>
              <p className='desc-p'>{post.content7}</p>
              <p className='desc-p'>{post.content8}</p>
              <p className='desc-p'>{post.content9}</p>
              <p className='desc-p'>{post.content10}</p>
            </div>

            <div className='desc'>
              <TitleSm title={post.titre3}/>
              <p className='desc-p'>{post.content11}</p>
              <p className='desc-p'>{post.content12}</p>
              <p className='desc-p'>{post.content13}</p>
              <TitleSm title={post.titre4}/>
              <p className='desc-p'>{post.content14}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default BlogPost
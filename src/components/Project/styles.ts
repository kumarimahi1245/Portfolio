import styled from "styled-components";

export const Container = styled.section`
  margin-top: 15rem;

  h2{
    text-align: center;
    font-size: 4rem;
    margin-bottom: 3rem;
  }

  .projects{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    padding: 1rem;
    overflow: hidden;

    .project{
      padding: 2rem 1.8rem;
      background-color: #2b2b2b;
      border-radius: 1.2rem;
      transition: 0.25s;
      display: flex;
      flex-direction: column;
      height: 500px; /* same height for all projects */
      color: #FFF;
      &:hover{
        transform: translateY(-5px);
        background-color: var(--pink);
      }

      header{
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--blue);
        margin-bottom: 2rem;

        .project-links{
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        a > img {
          width: 5rem;
        }
      }

      .body{
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;

        h3{
          margin-bottom: 1rem;
        }

        p{
          letter-spacing: 0.12rem;
          margin-bottom: 1rem;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 3; /* max 3 lines */
          -webkit-box-orient: vertical;

          a{
            color: #FFFF;
            border-bottom: 1px solid var(--green);
            transition: color 0.25s;
            &:hover{
              color: var(--green);
            }
          }
        }

        img, video{
          width: 100%;
          max-width: 280px;
          height: 180px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 1rem;
          box-shadow: 0 4px 15px rgba(0,0,0,0.25);
        }
      }

      footer{
        margin-top: auto;
        .tech-list{
          display: flex;
          align-items: center;
          gap: 2rem;
          font-size: 1.4rem;
          opacity: 0.6;
          flex-wrap: wrap;
          justify-content: center;
        }
      }
    }
  }

  @media (max-width: 960px){
    .projects{
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 740px){
    .projects{
      grid-template-columns: 1fr;
    }
  }
`;

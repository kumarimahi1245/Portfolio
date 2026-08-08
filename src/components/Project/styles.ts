import styled from "styled-components";

export const Container = styled.section`
  margin-top: 15rem;

  h2{
    text-align: center;
    font-size: 4rem;
    margin-bottom: 2rem;
  }

  .filter-tabs {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1.2rem;
    flex-wrap: wrap;
    margin-bottom: 3.5rem;
    padding: 0 1rem;

    .tab-btn {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 1rem 2rem;
      border-radius: 3rem;
      background-color: #2b2b2b;
      color: #ffffff;
      font-size: 1.5rem;
      font-weight: 500;
      border: 2px solid transparent;
      cursor: pointer;
      transition: all 0.3s ease;

      .badge {
        background-color: rgba(255, 255, 255, 0.15);
        color: #ffffff;
        font-size: 1.2rem;
        padding: 0.2rem 0.7rem;
        border-radius: 1rem;
        font-weight: 600;
        transition: all 0.3s ease;
      }

      &:hover {
        background-color: #383838;
        border-color: var(--green);
        transform: translateY(-2px);
        box-shadow: 0 4px 15px rgba(35, 206, 107, 0.2);
      }

      &.active {
        background: linear-gradient(135deg, var(--green) 0%, #1ab159 100%);
        color: #ffffff;
        border-color: var(--green);
        box-shadow: 0 6px 20px rgba(35, 206, 107, 0.35);

        .badge {
          background-color: rgba(0, 0, 0, 0.25);
          color: #ffffff;
        }
      }
    }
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
      min-height: 560px;
      height: auto;
      color: #FFF;
      &:hover{
        transform: translateY(-5px);
        background-color: var(--pink);
      }

      header{
        display: flex;
        align-items: center;
        justify-content: flex-end;
        color: var(--blue);
        margin-bottom: 1.5rem;

        .project-links{
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        a > img {
          width: 3.5rem;
          height: 3.5rem;
          transition: transform 0.2s;
          &:hover {
            transform: scale(1.15);
          }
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
          font-size: 2rem;
        }

        p{
          letter-spacing: 0.12rem;
          margin-bottom: 1.5rem;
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
          max-width: 100%;
          height: 300px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 1.5rem;
          box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }
      }

      footer{
        margin-top: auto;
        padding-top: 1rem;
        .tech-list{
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-size: 1.4rem;
          opacity: 0.8;
          flex-wrap: wrap;
          justify-content: center;
        }
      }
    }
  }

  .projects.emailers-grid {
    grid-template-columns: repeat(2, 1fr);
    max-width: 1050px;
    margin: 0 auto;

    .project .body img {
      width: 100%;
      max-width: 100%;
      height: 480px;
      object-fit: cover;
      object-position: top;
    }
  }

  @media (max-width: 960px){
    .projects, .projects.emailers-grid {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 740px){
    .filter-tabs {
      gap: 0.8rem;

      .tab-btn {
        padding: 0.8rem 1.4rem;
        font-size: 1.3rem;
      }
    }

    .projects{
      grid-template-columns: 1fr;
    }
  }
`;


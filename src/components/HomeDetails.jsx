import styled from "styled-components";

const HomeDetails = styled.div`
    z-index: 1;

    .container {
        display: flex;
        min-height: calc(100vh - 90px);

        .content {
            display: flex;
            flex-direction: column;
            flex: 1;
            align-items: center;

            .title {
                display: flex;
                padding: 2rem 4rem 0rem 4rem;

                h4 {
                    font-size: 1.3rem;
                }
            }

            .emptyFavorites {
                padding: 4rem 2rem;
                text-align: center;
                color: var(--gray-alt);

                i {
                    font-size: 3rem;
                    color: var(--red);
                }

                h3 {
                    margin: 1rem 0 0.5rem;
                    color: var(--font);
                }

                button {
                    margin-top: 1.5rem;
                    padding: 0.75rem 1.5rem;
                    border: none;
                    border-radius: 999px;
                    background: var(--purple);
                    color: var(--white);
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.2s ease;

                    &:hover {
                        filter: brightness(1.1);
                        transform: scale(1.03);
                    }
                }
            }
        }

        .content-cards {
            padding: 2rem 4rem;
            max-width: 90rem;

            display: flex;
            flex-wrap: wrap;
            justify-content: flex-start;
            gap: 3rem 5rem;

            .columnDetails {
                width: 150px;
                height: 200px;

                justify-content: center;
                display: flex;
                flex-wrap: wrap;
                color: var(--font);

                .cardDetails {
                    position: relative;
                    overflow: hidden;
                    isolation: isolate;
                    --pointer-x: 0;
                    --pointer-y: 0;
                    --glow-opacity: 0;
                    --glow-scale: 3.4;
                    width: 150px;
                    height: 200px;

                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: space-evenly;

                    & > :not(.cardGlow) {
                        position: relative;
                        z-index: 2;
                    }

                    background: var(--background-alt);
                    border-radius: 12px;
                    box-shadow: 1px 3px 9px 0px rgba(0, 0, 0, 0.25);

                    cursor: pointer;
                    transition: transform 0.25s ease, box-shadow 0.25s ease;
                    transform-style: preserve-3d;

                    .cardLink {
                        width: 100%;
                        height: 100%;
                        padding: 1rem 0.5rem;

                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: space-evenly;

                        text-decoration: none;
                        color: var(--font);
                    }

                    .favoriteButton {
                        position: absolute;
                        top: 0.5rem;
                        right: 0.5rem;
                        z-index: 3;

                        width: 2rem;
                        height: 2rem;
                        display: grid;
                        place-items: center;

                        border: 1px solid var(--border);
                        border-radius: 999px;
                        background: var(--background);
                        color: var(--gray-alt);
                        cursor: pointer;
                        transition: all 0.2s ease;

                        i {
                            font-size: 1rem;
                            line-height: 1;
                        }

                        &:hover {
                            color: var(--red);
                            transform: scale(1.08);
                        }

                        &.active {
                            color: var(--red);
                            border-color: var(--red);
                        }
                    }

                    img {
                        border-radius: 50px;
                    }

                    .cardGlow {
                        position: absolute;
                        inset: -8px;
                        z-index: 0;
                        display: grid;
                        place-items: center;
                        filter: blur(28px) saturate(2) brightness(1.25);
                        opacity: var(--glow-opacity);
                        transform: translate(
                                        calc(var(--pointer-x) * 32px),
                                        calc(var(--pointer-y) * 32px)
                                )
                                scale(var(--glow-scale));
                        transition: opacity 0.22s ease, transform 0.18s ease;
                        pointer-events: none;

                        img {
                            width: 120px;
                            height: 120px;
                            object-fit: contain;
                            border-radius: 999px;
                            filter: saturate(2.2);
                        }
                    }

                    &::after {
                        content: "";
                        position: absolute;
                        inset: 0;
                        border-radius: 12px;
                        background: radial-gradient(
                                        circle at calc(50% + var(--pointer-x) * 40%)
                                                calc(50% + var(--pointer-y) * 40%),
                                        color-mix(in srgb, var(--background-alt), transparent 20%),
                                        color-mix(in srgb, var(--font), transparent 90%)
                                );
                        opacity: 0.08;
                        pointer-events: none;
                        z-index: 1;
                    }

                    .item-image {
                        object-fit: cover;
                        width: 64px;
                        height: 64px;
                        border-radius: 12px;

                        transition: transform 0.2s ease, filter 0.2s ease;
                    }

                    h3, h4 {
                        font-family: Roboto;
                        font-weight: normal;
                        color: var(--font);
                        text-align: center;
                    }

                    h3 {
                        font-style: normal;
                        width: 100px;
                        font-size: 18px;
                        line-height: 21px;
                    }

                    h4 {
                        font-style: italic;
                        font-size: 14px;
                        line-height: 16px;
                    }

                    &.animated-hover:hover {
                        transform: translateY(-4px) scale(1.02);
                        box-shadow: 2px 6px 18px 0px rgba(0, 0, 0, 0.35);
                        --glow-opacity: 0.7;

                        .item-image {
                            transform: translateY(-2px) scale(1.02);
                            filter: drop-shadow(0px 6px 10px rgba(0, 0, 0, 0.25));
                        }
                    }

                    &.static-hover {
                        --glow-scale: 2.5;

                        &:hover {
                            transform: translateY(-3px) scale(1.01);
                            box-shadow: 2px 6px 18px 0px rgba(0, 0, 0, 0.35);
                            --glow-opacity: 0.5;
                            --pointer-x: 0;
                            --pointer-y: 0;

                            .item-image {
                                transform: translateY(-1px) scale(1.01);
                                filter: drop-shadow(0px 6px 10px rgba(0, 0, 0, 0.25));
                            }
                        }
                    }
                }
            }
        }
    }
}
`;

export default HomeDetails;

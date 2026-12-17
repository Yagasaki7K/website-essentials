import styled from "styled-components";

const DownloadDetails = styled.div`
    width: min(90rem, 100%);
    margin: 0 auto;
    padding: 2.5rem 3rem 8rem;

    .header {
        text-align: center;
        margin-bottom: 2rem;

        h1 {
            font-size: 2.5rem;
            background: -webkit-linear-gradient(90deg, var(--purple), var(--blue));
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        p {
            margin-top: 0.75rem;
            color: var(--gray-alt);
            font-size: 1.05rem;
        }
    }

    .tabs {
        display: flex;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 2rem;

        button {
            min-width: 12rem;
            padding: 0.85rem 1.5rem;
            border: 1px solid var(--border);
            border-radius: 999px;
            background: var(--background);
            color: var(--font);
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;

            i {
                margin-right: 0.5rem;
            }

            &:hover {
                transform: translateY(-2px);
            }

            &.active {
                border-color: transparent;
                background: linear-gradient(90deg, var(--purple), var(--blue));
                color: var(--font-black);
            }
        }
    }

    .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem;
        margin-bottom: 2rem;

        .search {
            flex: 1 1 22rem;

            input {
                width: 100%;
                height: 44px;
                padding: 0 1rem;
                border: 1px solid var(--border);
                border-radius: 999px;
                background: transparent;
                color: var(--font);
                font-size: 15px;
                outline: none;

                &::placeholder {
                    color: var(--gray-alt);
                }
            }
        }

        select {
            height: 44px;
            padding: 0 1rem;
            border: 1px solid var(--border);
            border-radius: 999px;
            background: var(--background);
            color: var(--font);
            font-size: 15px;
            outline: none;
            cursor: pointer;
        }

        .actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;

            button {
                height: 44px;
                padding: 0 1.25rem;
                border: 1px solid var(--border);
                border-radius: 999px;
                background: var(--background);
                color: var(--font);
                font-weight: 600;
                cursor: pointer;
                transition: all 0.2s ease;

                i {
                    margin-right: 0.4rem;
                }

                &:hover:not(:disabled) {
                    border-color: var(--purple);
                    transform: translateY(-2px);
                }

                &:disabled {
                    opacity: 0.45;
                    cursor: not-allowed;
                }
            }
        }
    }

    .softwareGrid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 1.25rem;

        .softwareCard {
            position: relative;
            display: flex;
            align-items: center;
            gap: 1rem;
            min-height: 7rem;
            padding: 1rem;
            border: 1px solid var(--border);
            border-radius: 12px;
            background: var(--background);
            box-shadow: 1px 3px 9px 0px rgba(0, 0, 0, 0.18);
            cursor: pointer;
            transition: all 0.2s ease;

            &:hover {
                transform: translateY(-3px);
                box-shadow: 2px 6px 18px 0px rgba(0, 0, 0, 0.28);
            }

            &.selected {
                border-color: var(--purple);
                box-shadow: 0 0 0 2px var(--purple);
            }

            input {
                position: absolute;
                top: 0.75rem;
                right: 0.75rem;
                width: 1.15rem;
                height: 1.15rem;
                accent-color: var(--purple);
                cursor: pointer;
            }

            img {
                width: 56px;
                height: 56px;
                border-radius: 12px;
                object-fit: cover;
                flex-shrink: 0;
            }

            .softwareInfo {
                min-width: 0;
                padding-right: 1.25rem;

                h3 {
                    font-size: 1rem;
                    line-height: 1.25;
                    overflow-wrap: anywhere;
                }

                h4 {
                    margin-top: 0.25rem;
                    font-size: 0.85rem;
                    font-style: italic;
                    font-weight: normal;
                    color: var(--gray-alt);
                    overflow-wrap: anywhere;
                }

                code {
                    display: block;
                    margin-top: 0.5rem;
                    font-size: 0.75rem;
                    color: var(--purple);
                    overflow-wrap: anywhere;
                }

                .favoriteMark {
                    display: inline-block;
                    margin-top: 0.5rem;
                    color: var(--red);
                    font-size: 0.8rem;
                    font-weight: 600;

                    i {
                        margin-right: 0.25rem;
                    }
                }
            }
        }
    }

    .emptyState {
        padding: 4rem 2rem;
        text-align: center;
        color: var(--gray-alt);

        i {
            font-size: 3rem;
        }

        h3 {
            margin: 1rem 0 0.5rem;
            color: var(--font);
        }
    }

    .summary {
        position: fixed;
        left: 50%;
        bottom: 1.5rem;
        transform: translateX(-50%);
        z-index: 50;

        width: min(72rem, calc(100% - 3rem));
        padding: 1rem 1.25rem;
        border: 1px solid var(--border);
        border-radius: 16px;
        background: var(--background);
        box-shadow: 0 12px 36px rgba(0, 0, 0, 0.3);

        .summaryRow {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;

            p {
                font-weight: 600;

                span {
                    color: var(--gray-alt);
                    font-weight: normal;
                }
            }

            button {
                padding: 0.85rem 1.75rem;
                border: none;
                border-radius: 999px;
                background: linear-gradient(90deg, var(--purple), var(--blue));
                color: var(--font-black);
                font-size: 1rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.2s ease;

                i {
                    margin-right: 0.5rem;
                }

                &:hover:not(:disabled) {
                    filter: brightness(1.08);
                    transform: translateY(-2px);
                }

                &:disabled {
                    opacity: 0.45;
                    cursor: not-allowed;
                }
            }
        }

        .commandPreview {
            width: 100%;
            margin-top: 1rem;
            padding: 0.85rem 1rem;
            border: 1px solid var(--border);
            border-radius: 10px;
            background: var(--background-alt);
            color: var(--font);
            font-family: monospace;
            font-size: 0.85rem;
            line-height: 1.5;
            resize: vertical;
        }
    }

    @media (max-width: 768px) {
        padding: 2rem 1rem 10rem;

        .tabs {
            button {
                min-width: 0;
                flex: 1;
            }
        }

        .summary {
            width: calc(100% - 2rem);
            bottom: 1rem;

            .summaryRow {
                button {
                    width: 100%;
                }
            }
        }
    }
`;

export default DownloadDetails;

import styled from 'styled-components/macro';
import tw, { theme } from 'twin.macro';

const SubNavigation = styled.div`
    ${tw`w-full bg-neutral-800/50 backdrop-blur-sm shadow-md overflow-x-auto border-b border-white/5`};

    & > div {
        ${tw`flex items-center text-sm mx-auto px-2`};
        max-width: 1200px;

        & > a,
        & > div {
            ${tw`inline-block py-3 px-4 text-neutral-300 no-underline whitespace-nowrap transition-all duration-150 rounded-t-md mt-1`};

            &:not(:first-of-type) {
                ${tw`ml-2`};
            }

            &:hover {
                ${tw`text-white bg-white/5`};
            }

            &:active,
            &.active {
                ${tw`text-white bg-neutral-800 border-b-2 border-primary-500`};
                box-shadow: none;
            }
        }
    }
`;

export default SubNavigation;

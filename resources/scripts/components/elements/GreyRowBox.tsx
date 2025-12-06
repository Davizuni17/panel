import styled from 'styled-components/macro';
import tw from 'twin.macro';

export default styled.div<{ $hoverable?: boolean }>`
    ${tw`flex rounded-xl no-underline text-neutral-200 items-center bg-neutral-800 p-4 border border-neutral-700/50 transition-all duration-150 overflow-hidden shadow-md`};

    ${(props) => props.$hoverable !== false && tw`hover:border-neutral-600 hover:shadow-lg hover:bg-neutral-800/80`};

    & .icon {
        ${tw`rounded-full w-16 flex items-center justify-center bg-neutral-700 p-3 text-neutral-300`};
    }
`;

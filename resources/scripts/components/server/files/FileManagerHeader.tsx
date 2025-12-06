import React, { useState } from 'react';
import { ServerContext } from '@/state/server';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrochip, faMemory, faHdd, faNetworkWired } from '@fortawesome/free-solid-svg-icons';
import { bytesToString } from '@/lib/formatters';
import useWebsocketEvent from '@/plugins/useWebsocketEvent';
import PowerButtons from '@/components/server/console/PowerButtons';
import tw from 'twin.macro';
import styled from 'styled-components/macro';
import { SocketEvent } from '@/components/server/events';

type Stats = Record<'memory' | 'cpu' | 'disk' | 'uptime' | 'rx' | 'tx', number>;

const StatusBadge = styled.div<{ status: string }>`
    ${tw`px-2 py-1 rounded text-xs font-bold uppercase ml-4`}
    ${(props) =>
        props.status === 'running'
            ? tw`bg-green-500 text-green-50`
            : props.status === 'offline'
            ? tw`bg-red-500 text-red-50`
            : tw`bg-yellow-500 text-yellow-50`}
`;

const StatItem = ({ icon, children }: { icon: any; children: React.ReactNode }) => (
    <div css={tw`flex items-center mr-6 text-sm text-gray-400`}>
        <FontAwesomeIcon icon={icon} css={tw`mr-2`} />
        {children}
    </div>
);

export default () => {
    const name = ServerContext.useStoreState((state) => state.server.data!.name);
    const status = ServerContext.useStoreState((state) => state.status.value || 'offline');
    const limits = ServerContext.useStoreState((state) => state.server.data!.limits);
    const allocation = ServerContext.useStoreState((state) => state.server.data!.allocations.find((a) => a.isDefault));

    const [stats, setStats] = useState<Stats>({ memory: 0, cpu: 0, disk: 0, uptime: 0, tx: 0, rx: 0 });

    useWebsocketEvent(SocketEvent.STATS, (data) => {
        setStats(JSON.parse(data));
    });

    const statusText =
        {
            running: 'En línea',
            offline: 'Fuera de línea',
            starting: 'Iniciando',
            stopping: 'Deteniendo',
        }[status] || status;

    return (
        <div css={tw`bg-gray-800 rounded-lg p-4 mb-4 shadow-md`}>
            <div css={tw`flex justify-between items-center mb-4`}>
                <div css={tw`flex items-center`}>
                    <h1 css={tw`text-xl font-bold text-gray-100`}>{name}</h1>
                    <StatusBadge status={status}>{statusText}</StatusBadge>
                </div>
                <PowerButtons className={'flex space-x-2'} />
            </div>
            <div css={tw`flex flex-wrap items-center bg-gray-900 rounded p-3`}>
                {allocation && (
                    <StatItem icon={faNetworkWired}>
                        {allocation.alias || `${allocation.ip}:${allocation.port}`}
                    </StatItem>
                )}
                <StatItem icon={faMicrochip}>
                    {stats.cpu.toFixed(1)}% <span css={tw`text-gray-600 mx-1`}>/</span>{' '}
                    {limits.cpu ? `${limits.cpu}%` : '∞'}
                </StatItem>
                <StatItem icon={faMemory}>
                    {bytesToString(stats.memory)} <span css={tw`text-gray-600 mx-1`}>/</span>{' '}
                    {limits.memory ? bytesToString(limits.memory * 1024 * 1024) : '∞'}
                </StatItem>
                <StatItem icon={faHdd}>
                    {bytesToString(stats.disk)} <span css={tw`text-gray-600 mx-1`}>/</span>{' '}
                    {limits.disk ? bytesToString(limits.disk * 1024 * 1024) : '∞'}
                </StatItem>
            </div>
        </div>
    );
};

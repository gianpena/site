let monkeytype_username: string = $state('');
let typegg_username: string = $state('');

export const setMonkeytypeUsername = (username: string): void => {
    monkeytype_username = username;
};

export const setTypeGGUsername = (username: string): void => {
    typegg_username = username;
};

export const getMonkeytypeUsername = (): string => {
    return monkeytype_username;
};

export const getTypeGGUsername = (): string => {
    return typegg_username;
};
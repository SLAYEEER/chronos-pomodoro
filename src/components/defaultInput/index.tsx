type DefaultInputProps = {
    labelText: string,
    id: string;
} & React.ComponentProps<'input'>;

export function DefaultInput ( { id, type, labelText, ...rest }: DefaultInputProps ) {
    return (
        <>
            <label htmlFor={id}>{labelText}</label>
            <input id={id} type={type} {...rest} />
        </>
    );
}
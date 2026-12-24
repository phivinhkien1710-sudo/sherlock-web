export type User = {
    name: string
    email: string
}

const FAKE_USER: User = {
    name: 'Det. J. Ramos',
    email: 'j.ramos@example.gov'
}

const FAKE_PASSWORD = 'fake-password'

export async function signIn(email: string, password: string): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 800))

    if (email.toLowerCase() !== FAKE_USER.email || password !== FAKE_PASSWORD) {
        throw new Error('Email or password is incorrect.')
    }

    return FAKE_USER
}
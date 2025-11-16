export class IndexController {
    public getIndex(req: Request, res: Response): void {
        res.send('Hello, World!');
    }

    public postIndex(req: Request, res: Response): void {
        const data = req.body;
        res.json({ message: 'Data received', data });
    }
}